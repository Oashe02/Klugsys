import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";
import crypto from "crypto";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

interface DataRequestBody {
  email: string;
  requestType: "access" | "deletion" | "portability";
  language?: "en" | "ar";
}

export async function POST(request: Request): Promise<Response> {
  try {
    const {
      email,
      requestType,
      language = "en",
    }: DataRequestBody = await request.json();

    // 1. Validate input
    if (!email || !requestType) {
      return NextResponse.json(
        { error: "Email and request type are required" },
        { status: 400 },
      );
    }

    if (!["access", "deletion", "portability"].includes(requestType)) {
      return NextResponse.json(
        { error: "Invalid request type" },
        { status: 400 },
      );
    }

    // 2. Check if user has any data
    const hasData = await checkUserData(email);
    if (!hasData) {
      return NextResponse.json(
        { error: "No data found for this email address" },
        { status: 404 },
      );
    }

    // 3. Generate verification code
    const verificationCode = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // 4. Create audit record
    const auditRecord = await prisma.complianceAudit.create({
      data: {
        auditType: "gdpr_request",
        userEmail: email,
        requestType,
        status: "pending",
        verificationCode,
        expiresAt,
        requestData: {
          language,
          requestedAt: new Date().toISOString(),
          userAgent: request.headers.get("user-agent") || "",
          ipAddress: request.headers.get("x-forwarded-for") || "",
        },
      },
    });

    // 5. Send verification email
    await sendVerificationEmail(email, requestType, verificationCode, language);

    // 6. Log the request
    await prisma.log.create({
      data: {
        name: "gdpr_request_initiated",
        value: {
          email,
          requestType,
          language,
          timestamp: new Date().toISOString(),
          auditId: auditRecord.id,
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: getRequestMessage(requestType, language),
      requestId: auditRecord.id,
    });
  } catch (error: any) {
    console.error("Data request error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function checkUserData(email: string): Promise<boolean> {
  const contactSubmissions = await prisma.contactSubmission.count({
    where: { email },
  });

  const userConsents = await prisma.userConsent.count({
    where: { email },
  });

  const processingLogs = await prisma.dataProcessingLog.count({
    where: { userEmail: email },
  });

  return contactSubmissions + userConsents + processingLogs > 0;
}

async function sendVerificationEmail(
  email: string,
  requestType: "access" | "deletion" | "portability",
  verificationCode: string,
  language: "en" | "ar" = "en",
): Promise<void> {
  const messages = {
    en: {
      access: {
        subject: "Data Access Request Verification - KLUGSYS",
        title: "Verify Your Data Access Request",
        body: "Click the link below to verify your data access request:",
      },
      deletion: {
        subject: "Data Deletion Request Verification - KLUGSYS",
        title: "Verify Your Data Deletion Request",
        body: "Click the link below to verify your data deletion request. This action cannot be undone.",
      },
      portability: {
        subject: "Data Portability Request Verification - KLUGSYS",
        title: "Verify Your Data Portability Request",
        body: "Click the link below to verify your data portability request:",
      },
    },
    ar: {
      access: {
        subject: "تأكيد طلب الوصول للبيانات - كلوجسيس",
        title: "تأكيد طلب الوصول للبيانات",
        body: "اضغط على الرابط أدناه لتأكيد طلب الوصول للبيانات:",
      },
      deletion: {
        subject: "تأكيد طلب حذف البيانات - كلوجسيس",
        title: "تأكيد طلب حذف البيانات",
        body: "اضغط على الرابط أدناه لتأكيد طلب حذف البيانات. هذا الإجراء لا يمكن التراجع عنه.",
      },
      portability: {
        subject: "تأكيد طلب نقل البيانات - كلوجسيس",
        title: "تأكيد طلب نقل البيانات",
        body: "اضغط على الرابط أدناه لتأكيد طلب نقل البيانات:",
      },
    },
  };

  const msg =
    (messages[language] as any)?.[requestType] || messages.en[requestType];
  const verificationUrl = `https://klugsys.com/privacy/verify?code=${verificationCode}&email=${encodeURIComponent(email)}&type=${requestType}`;

  await resend.emails.send({
    from: "privacy@klugsys.com",
    to: [email],
    subject: msg.subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #6366f1;">${msg.title}</h2>
        <p>${msg.body}</p>
        <div style="margin: 30px 0;">
          <a href="${verificationUrl}" style="background: #6366f1; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Verify Request / تأكيد الطلب
          </a>
        </div>
        <p style="color: #64748b; font-size: 14px;">
          This link will expire in 24 hours. If you didn't request this, please ignore this email.
        </p>
        <p style="color: #64748b; font-size: 14px;">
          KLUGSYS Privacy Team<br>
          privacy@klugsys.com
        </p>
      </div>
    `,
  });
}

function getRequestMessage(
  requestType: "access" | "deletion" | "portability",
  language: "en" | "ar" = "en",
): string {
  const messages = {
    en: {
      access:
        "A verification email has been sent. Please check your email to complete the data access request.",
      deletion:
        "A verification email has been sent. Please check your email to complete the data deletion request.",
      portability:
        "A verification email has been sent. Please check your email to complete the data portability request.",
    },
    ar: {
      access:
        "تم إرسال بريد إلكتروني للتحقق. يرجى فحص بريدك الإلكتروني لإكمال طلب الوصول للبيانات.",
      deletion:
        "تم إرسال بريد إلكتروني للتحقق. يرجى فحص بريدك الإلكتروني لإكمال طلب حذف البيانات.",
      portability:
        "تم إرسال بريد إلكتروني للتحقق. يرجى فحص بريدك الإلكتروني لإكمال طلب نقل البيانات.",
    },
  };

  return (messages[language] as any)?.[requestType] || messages.en[requestType];
}

// In the following code, check your Prisma schema for the correct model names and update accordingly:
// - complianceAudit
// - ContactSubmission
// - userConsent
// - dataProcessingLog
// If your models use snake_case or PascalCase, update the code to match.
// Example: prisma.contact_submission or prisma.ContactSubmission
