import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

interface DeletionCounts {
  contactSubmissions: number;
  userConsents: number;
  processingLogs: number;
  total: number;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const {
      email,
      verificationCode,
    }: { email: string; verificationCode: string } = await request.json();

    // 1. Validate input
    if (!email || !verificationCode) {
      return NextResponse.json(
        { error: "Email and verification code are required" },
        { status: 400 },
      );
    }

    // 2. Verify the request
    const auditRecord = await prisma.complianceAudit.findFirst({
      where: {
        userEmail: email,
        verificationCode,
        auditType: "gdpr_request",
        requestType: "deletion",
        status: "pending",
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    if (!auditRecord) {
      return NextResponse.json(
        { error: "Invalid or expired verification code" },
        { status: 400 },
      );
    }

    // 3. Count records before deletion
    const recordCounts = await countUserRecords(email);

    // 4. Delete user data
    await deleteUserData(email, auditRecord.id);

    // 5. Update audit record
    await prisma.complianceAudit.update({
      where: { id: auditRecord.id },
      data: {
        status: "completed",
        processedAt: new Date(),
        responseData: {
          deletedRecords: { ...recordCounts },
          deletedAt: new Date().toISOString(),
        },
      },
    });

    // 6. Log the deletion
    await prisma.log.create({
      data: {
        name: "gdpr_data_deletion",
        value: {
          email,
          timestamp: new Date().toISOString(),
          recordsDeleted: { ...recordCounts },
          totalRecords: recordCounts.total,
        },
      },
    });

    // 7. Send confirmation email
    await sendDeletionConfirmation(email);

    return NextResponse.json({
      success: true,
      message: "Personal data deleted successfully",
      deletedRecords: recordCounts,
    });
  } catch (error: any) {
    console.error("Data deletion error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function countUserRecords(email: string): Promise<DeletionCounts> {
  const contactSubmissions = await prisma.contactSubmission.count({
    where: { email },
  });

  const userConsents = await prisma.userConsent.count({
    where: { email },
  });

  const processingLogs = await prisma.dataProcessingLog.count({
    where: { userEmail: email },
  });

  return {
    contactSubmissions,
    userConsents,
    processingLogs,
    total: contactSubmissions + userConsents + processingLogs,
  };
}

async function deleteUserData(
  email: string,
  currentAuditId: string,
): Promise<void> {
  // Use transaction to ensure all data is deleted atomically
  await prisma.$transaction(async (tx) => {
    // Delete contact submissions
    await tx.contactSubmission.deleteMany({
      where: { email },
    });

    // Delete user consents
    await tx.userConsent.deleteMany({
      where: { email },
    });

    // Anonymize processing logs (keep for audit purposes but remove PII)
    await tx.dataProcessingLog.updateMany({
      where: { userEmail: email },
      data: {
        userEmail: "[DELETED]",
        clientIP: "[DELETED]",
        userAgent: "[DELETED]",
      },
    });

    // Delete compliance audit records for this user (except the current deletion request)
    await tx.complianceAudit.deleteMany({
      where: {
        userEmail: email,
        auditType: { not: "gdpr_request" },
        id: { not: currentAuditId },
      },
    });
  });
}

async function sendDeletionConfirmation(email: string): Promise<void> {
  try {
    await resend.emails.send({
      from: "privacy@klugsys.com",
      to: [email],
      subject: "Data Deletion Confirmation - KLUGSYS",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6366f1;">Data Deletion Confirmed</h2>
          <p>Your personal data has been successfully deleted from our systems.</p>
          <p>This includes:</p>
          <ul>
            <li>Contact form submissions</li>
            <li>Consent records</li>
            <li>Communication history</li>
          </ul>
          <p>If you have any questions, please contact our privacy team at privacy@klugsys.com</p>
          <p>Best regards,<br>KLUGSYS Privacy Team</p>
        </div>
      `,
    });
  } catch (error: any) {
    console.error("Failed to send deletion confirmation:", error);
  }
}
