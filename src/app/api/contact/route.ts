// app/api/contact/route.ts
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { headers } from "next/headers";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const resend = new Resend(process.env.RESEND_API_KEY);

// Use a singleton pattern for PrismaClient to avoid disconnect issues in serverless
let prisma: PrismaClient;
if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  if (!(globalThis as any).prisma) {
    (globalThis as any).prisma = new PrismaClient();
  }
  prisma = (globalThis as any).prisma;
}

// Rate limiting store (in production, use Redis or database)
const rateLimitStore = new Map();

// GDPR compliant countries
const EU_COUNTRIES = [
  "AT",
  "BE",
  "BG",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "HU",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SK",
];

// Middle East countries requiring special compliance
const ME_COUNTRIES = ["SA", "AE", "KW", "QA", "BH", "OM", "JO", "LB"];

export async function POST(request: Request): Promise<Response> {
  try {
    // 1. Extract headers and client info
    const headersList = headers();
    const clientIP = getClientIP(headersList);
    const userAgent = headersList.get("user-agent") || "";
    const country = getCountryFromIP(headersList);
    const referer = headersList.get("referer") || "";

    // 2. Rate limiting check
    const rateLimitResult = await checkRateLimit(clientIP);
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          error: "Too many requests. Please try again later.",
          retryAfter: rateLimitResult.retryAfter,
        },
        { status: 429 },
      );
    }

    // 3. Parse and validate request body
    const body = await request.json();
    const validationResult = validateContactData(body);

    if (!validationResult.valid || !validationResult.data) {
      return NextResponse.json(
        { error: validationResult.error },
        { status: 400 },
      );
    }

    const sanitizedData = validationResult.data;

    // 4. Check regional compliance requirements
    const complianceContext = determineComplianceContext(country);

    // 5. Verify consent based on regional requirements
    const consentResult = await validateConsent(
      sanitizedData,
      complianceContext,
    );
    if (!consentResult.valid) {
      return NextResponse.json({ error: consentResult.error }, { status: 400 });
    }

    // 6. Generate unique submission ID for tracking
    const submissionId = generateSubmissionId();

    // 7. Store contact submission in database
    const contactSubmission = await prisma.contactSubmission.create({
      data: {
        submissionId,
        name: sanitizedData.name,
        email: sanitizedData.email,
        company: sanitizedData.company,
        industry: sanitizedData.industry,
        message: sanitizedData.message,
        language: sanitizedData.language,
        country,
        clientIP: hashIP(clientIP),
        userAgent: hashUserAgent(userAgent),
        referer,
        complianceFramework: complianceContext.framework,
        consentGiven: true,
        consentTimestamp: new Date(),
        consentDetails: consentResult.consentDetails,
        status: "PENDING",
        source: "contact_form",
      },
    });

    // 8. Log initial data processing activity
    await logDataProcessingActivity({
      submissionId,
      contactSubmissionId: contactSubmission.id,
      activity: "contact_form_submission",
      dataType: "contact_information",
      purpose: "business_inquiry_response",
      legalBasis: complianceContext.isEU ? "consent" : "legitimate_interest",
      userEmail: sanitizedData.email,
      userCountry: country,
      clientIP: hashIP(clientIP),
      userAgent: hashUserAgent(userAgent),
      retention: complianceContext.dataRetentionPeriod,
      source: "contact_form",
      consentDetails: consentResult.consentDetails,
      complianceFramework: complianceContext.framework,
      marketingConsent: sanitizedData.marketingConsent,
      timestamp: sanitizedData.timestamp,
    });

    // 9. Send internal notification email
    const internalEmailResult = await sendInternalNotification(sanitizedData, {
      submissionId,
      country,
      complianceContext,
      timestamp: sanitizedData.timestamp,
      marketingConsent: sanitizedData.marketingConsent,
    });

    // 10. Update submission status and log email result
    await prisma.contactSubmission.update({
      where: { id: contactSubmission.id },
      data: {
        internalEmailSent: internalEmailResult.success,
        internalEmailError: internalEmailResult.success
          ? null
          : internalEmailResult.error,
        lastProcessedAt: new Date(),
      },
    });

    if (!internalEmailResult.success) {
      console.error("Internal email failed:", internalEmailResult.error);

      await logDataProcessingActivity({
        submissionId,
        contactSubmissionId: contactSubmission.id,
        activity: "email_delivery_failed",
        userEmail: sanitizedData.email,
      });
    }

    // 11. Send confirmation email to user
    const confirmationResult = await sendUserConfirmation(sanitizedData, {
      submissionId,
      complianceContext,
      language: body.language || "en",
      timestamp: sanitizedData.timestamp,
      marketingConsent: sanitizedData.marketingConsent,
    });

    // 12. Update submission with confirmation email status
    await prisma.contactSubmission.update({
      where: { id: contactSubmission.id },
      data: {
        confirmationEmailSent: confirmationResult.success,
        confirmationEmailError: confirmationResult.success
          ? null
          : confirmationResult.error,
        status: "PROCESSED",
        lastProcessedAt: new Date(),
      },
    });

    // 13. Log successful processing
    await logDataProcessingActivity({
      submissionId,
      contactSubmissionId: contactSubmission.id,
      activity: "contact_form_processed_successfully",
      userEmail: sanitizedData.email,
    });

    // 14. Return success response
    return NextResponse.json({
      success: true,
      message: getSuccessMessage(body.language || "en"),
      submissionId,
      estimatedResponseTime: "24 hours",
    });
  } catch (error: any) {
    console.error("Contact form error:", error);

    // Log error for compliance monitoring
    await logDataProcessingActivity({
      activity: "contact_form_error",
    });

    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 },
    );
  }
}

// Helper Functions

function getClientIP(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0] ||
    headers.get("x-real-ip") ||
    headers.get("cf-connecting-ip") ||
    "127.0.0.1"
  );
}

function getCountryFromIP(headers: Headers): string {
  return headers.get("cf-ipcountry") || headers.get("x-country-code") || "US";
}

async function checkRateLimit(
  clientIP: string,
): Promise<{ allowed: boolean; retryAfter?: number }> {
  const key = `rate_limit_${clientIP}`;
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 5; // 5 requests per 15 minutes

  // Check recent rate limit logs in database
  const recentLogs = await prisma.log.findMany({
    where: {
      name: "rate_limit_check",
      value: {
        equals: { clientIP: hashIP(clientIP) },
      },
    },
  });

  // Remove createdAt-based filtering, just limit by count
  if (recentLogs.length >= maxRequests) {
    return {
      allowed: false,
      // retryAfter: undefined, // No retryAfter without createdAt
    };
  }

  // Log this rate limit check
  await prisma.log.create({
    data: {
      name: "rate_limit_check",
      value: {
        clientIP: hashIP(clientIP),
        timestamp: now,
        userAgent: hashUserAgent(headers().get("user-agent") || ""),
      },
    },
  });

  return { allowed: true };
}

function validateContactData(data: any): {
  valid: boolean;
  error?: string;
  data?: any;
} {
  const errors: string[] = [];

  // Required fields validation
  if (
    !data.firstName ||
    typeof data.firstName !== "string" ||
    data.firstName.trim().length < 2
  ) {
    errors.push("First name is required and must be at least 2 characters");
  }
  if (
    !data.lastName ||
    typeof data.lastName !== "string" ||
    data.lastName.trim().length < 2
  ) {
    errors.push("Last name is required and must be at least 2 characters");
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.push("Valid email address is required");
  }
  if (
    !data.message ||
    typeof data.message !== "string" ||
    data.message.trim().length < 10
  ) {
    errors.push("Message is required and must be at least 10 characters");
  }
  // Consent validation (use dataConsent)
  if (!data.dataConsent || data.dataConsent !== true) {
    errors.push("Consent to data processing is required");
  }
  if (errors.length > 0) {
    return { valid: false, error: errors.join(". ") };
  }
  // Sanitize and return clean data
  return {
    valid: true,
    data: {
      name: `${sanitizeInput(data.firstName, 50)} ${sanitizeInput(data.lastName, 50)}`.trim(),
      firstName: sanitizeInput(data.firstName, 50),
      lastName: sanitizeInput(data.lastName, 50),
      email: sanitizeInput(data.email, 100),
      phoneNumber: sanitizeInput(data.phoneNumber || "", 30),
      company: sanitizeInput(data.company || "", 100),
      industry: sanitizeInput(data.industry || "", 50),
      message: sanitizeInput(data.message, 5000),
      consent: true, // for legacy code
      dataConsent: true,
      marketingConsent: !!data.marketingConsent,
      timestamp: data.timestamp || new Date().toISOString(),
      language: data.language || "en",
      source: "contact_form",
    },
  };
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 100;
}

function sanitizeInput(input: string, maxLength = 1000): string {
  if (!input) return "";

  return input
    .toString()
    .trim()
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .replace(/[<>'"&]/g, "") // Remove dangerous characters
    .substring(0, maxLength);
}

function determineComplianceContext(country: string) {
  const isEU = EU_COUNTRIES.includes(country);
  const isME = ME_COUNTRIES.includes(country);

  return {
    country,
    isEU,
    isME,
    framework: isEU ? "GDPR" : isME ? "PDPL" : "STANDARD",
    dataRetentionPeriod: isEU ? "24_months" : isME ? "12_months" : "24_months",
    requiresExplicitConsent: isEU || isME,
    requiresDataLocalization: isME && ["SA", "AE"].includes(country),
    requiresArabicPolicy: isME,
  };
}

async function validateConsent(data: any, complianceContext: any) {
  if (!data.consent) {
    return {
      valid: false,
      error: "Explicit consent is required for data processing",
    };
  }

  const consentDetails = {
    timestamp: new Date().toISOString(),
    ipAddress: hashIP(getClientIP(headers())),
    userAgent: hashUserAgent(headers().get("user-agent") || ""),
    consentVersion: "1.0",
    framework: complianceContext.framework,
    purposes: ["business_inquiry_response", "service_information"],
    dataTypes: ["contact_information", "communication_preferences"],
    retentionPeriod: complianceContext.dataRetentionPeriod,
  };

  return {
    valid: true,
    consentDetails,
  };
}

function generateSubmissionId() {
  return `sub_${Date.now()}_${crypto.randomBytes(8).toString("hex")}`;
}

function hashIP(ip: string) {
  return crypto
    .createHash("sha256")
    .update(ip + process.env.HASH_SALT)
    .digest("hex")
    .substring(0, 16);
}

function hashUserAgent(userAgent: string) {
  return crypto
    .createHash("sha256")
    .update(userAgent + process.env.HASH_SALT)
    .digest("hex")
    .substring(0, 16);
}

async function logDataProcessingActivity(activity: any) {
  try {
    const logEntry = {
      timestamp: new Date().toISOString(),
      ...activity,
      source: activity.source || "contact_api",
    };

    // Store in database using Prisma
    await prisma.log.create({
      data: {
        name: "data_processing_activity",
        value: logEntry,
      },
    });

    // Also log to console for development
    console.log("DATA_PROCESSING_LOG:", JSON.stringify(logEntry));
  } catch (error) {
    console.error("Failed to log data processing activity:", error);
  }
}

async function sendInternalNotification(data: any, metadata: any) {
  try {
    const emailContent = generateInternalEmailTemplate(data, metadata);

    const { data: emailData, error } = await resend.emails.send({
      from: "noreply@controlshift.ae",
      to: ["ashadnasim123@gmail.com"],
      subject: `New Contact Inquiry - ${data.name} (${metadata.submissionId})`,
      html: emailContent,
      headers: {
        "X-Priority": "1",
        "X-MSMail-Priority": "High",
        "X-Submission-ID": metadata.submissionId,
        "X-Compliance-Framework": metadata.complianceContext.framework,
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, messageId: emailData?.id };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

async function sendUserConfirmation(data: any, metadata: any) {
  try {
    const emailContent = generateConfirmationEmailTemplate(data, metadata);

    const { data: emailData, error } = await resend.emails.send({
      from: "noreply@controlshift.ae",
      to: [data.email],
      subject: getConfirmationSubject(metadata.language),
      html: emailContent,
      headers: {
        "X-Submission-ID": metadata.submissionId,
        "X-Auto-Generated": "true",
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, messageId: emailData?.id };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

function generateInternalEmailTemplate(data: any, metadata: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>New Contact Inquiry</title>
    </head>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #6366f1; margin-top: 0;">New Contact Inquiry</h2>
            <p style="color: #64748b; margin: 0;">Submission ID: ${metadata.submissionId}</p>
            <p style="color: #64748b; margin: 0;">Received: ${metadata.timestamp}</p>
            <p style="color: #64748b; margin: 0;">Country: ${metadata.country}</p>
            <p style="color: #64748b; margin: 0;">Compliance: ${metadata.complianceContext.framework}</p>
        </div>
        <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <h3 style="color: #1e293b; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>First Name:</strong> ${data.firstName}</p>
            <p><strong>Last Name:</strong> ${data.lastName}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone Number:</strong> ${data.phoneNumber || "Not provided"}</p>
            <p><strong>Company:</strong> ${data.company || "Not provided"}</p>
            <p><strong>Industry:</strong> ${data.industry || "Not provided"}</p>
            <h3 style="color: #1e293b;">Message</h3>
            <div style="background: #f8fafc; padding: 15px; border-radius: 4px; border-left: 4px solid #6366f1;">
                <p style="margin: 0; white-space: pre-wrap;">${data.message}</p>
            </div>
        </div>
        
        <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin-top: 20px; border-left: 4px solid #f59e0b;">
            <h4 style="color: #92400e; margin-top: 0;">Compliance Information</h4>
            <p style="color: #92400e; margin: 0; font-size: 14px;">
                ✓ Explicit consent provided<br>
                ✓ Data processing logged<br>
                ✓ ${metadata.complianceContext.framework} compliance verified<br>
                ✓ Retention period: ${metadata.complianceContext.dataRetentionPeriod}
            </p>
        </div>
        
        <div style="margin-top: 30px; padding: 20px; background: #f1f5f9; border-radius: 8px;">
            <h4 style="color: #334155; margin-top: 0;">Quick Actions</h4>
            <p style="margin: 10px 0;">
                <a href="mailto:${data.email}" style="background: #6366f1; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reply to ${data.name}</a>
            </p>
            <p style="margin: 10px 0;">
                <a href="https://klugsys.com/admin/submissions/${metadata.submissionId}" style="background: #64748b; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Full Submission</a>
            </p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #fee2e2; border-radius: 8px; border-left: 4px solid #ef4444;">
            <p style="color: #dc2626; margin: 0; font-size: 14px;">
                <strong>Data Protection Reminder:</strong> This inquiry contains personal data and must be handled according to our privacy policies and applicable regulations (${metadata.complianceContext.framework}).
            </p>
        </div>
    </body>
    </html>
  `;
}

function generateConfirmationEmailTemplate(data: any, metadata: any) {
  const messages = {
    en: {
      title: "Thank you for contacting KLUGSYS",
      greeting: `Dear ${data.name},`,
      body: "We have received your inquiry and will respond within 24 hours during business days.",
      explore:
        "In the meantime, feel free to explore our services and insights:",
      services: "Our Services",
      insights: "Latest Insights",
      closing: "Best regards,<br>The KLUGSYS Team",
      footer:
        "This email was sent because you submitted a contact form on our website. Your data is processed according to our Privacy Policy.",
      unsubscribe:
        "If you did not submit this form, please contact us immediately.",
    },
    ar: {
      title: "شكراً لتواصلك مع كلوجسيس",
      greeting: `عزيزي ${data.name}،`,
      body: "لقد استلمنا استفسارك وسنرد خلال 24 ساعة في أيام العمل.",
      explore: "في الوقت نفسه، لا تتردد في استكشاف خدماتنا ورؤانا:",
      services: "خدماتنا",
      insights: "أحدث الرؤى",
      closing: "مع أطيب التحيات،<br>فريق كلوجسيس",
      footer:
        "تم إرسال هذا البريد الإلكتروني لأنك قمت بإرسال نموذج اتصال على موقعنا. تتم معالجة بياناتك وفقاً لسياسة الخصوصية الخاصة بنا.",
      unsubscribe: "إذا لم تقم بإرسال هذا النموذج، يرجى الاتصال بنا فوراً.",
    },
  };

  // Add type assertion for translation object access
  const lang =
    typeof metadata.language === "string" &&
    (metadata.language === "en" || metadata.language === "ar")
      ? metadata.language
      : "en";
  const msg = messages[lang as "en" | "ar"];
  const isRTL = lang === "ar";

  return `
    <!DOCTYPE html>
    <html${isRTL ? ' dir="rtl"' : ""}>
    <head>
        <meta charset="UTF-8">
        <title>${msg.title}</title>
    </head>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;${isRTL ? " direction: rtl;" : ""}">
        <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 24px;">${msg.title}</h1>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
            <p style="font-size: 18px; color: #1e293b;">${msg.greeting}</p>
            <p style="color: #475569; line-height: 1.6;">${msg.body}</p>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #6366f1; margin-top: 0;">${msg.explore}</h3>
                <p style="margin: 15px 0;">
                    <a href="https://klugsys.com/services" style="background: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 5px;">${msg.services}</a>
                    <a href="https://klugsys.com/insights" style="background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 5px;">${msg.insights}</a>
                </p>
            </div>
            
            <p style="color: #475569; margin-top: 30px;">${msg.closing}</p>
        </div>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="color: #334155; margin-top: 0;">Your Submission Details</h4>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Reference ID: ${metadata.submissionId}</p>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Submitted: ${new Date().toLocaleDateString()}</p>
            <p style="color: #64748b; margin: 5px 0; font-size: 14px;">Expected Response: Within 24 hours</p>
        </div>
        
        <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; color: #64748b; font-size: 12px;">
            <p>${msg.footer}</p>
            <p><strong>${msg.unsubscribe}</strong></p>
            <p>
                KLUGSYS UG<br>
                Aachen, Germany<br>
                <a href="mailto:info@klugsys.com">info@klugsys.com</a> | 
                <a href="https://klugsys.com/privacy">Privacy Policy</a>
            </p>
        </div>
    </body>
    </html>
  `;
}

function getSuccessMessage(language: string): string {
  const messages: Record<string, string> = {
    en: "Thank you for your inquiry! We will respond within 24 hours.",
    ar: "شكراً لك على استفسارك! سنرد خلال 24 ساعة.",
    de: "Vielen Dank für Ihre Anfrage! Wir werden innerhalb von 24 Stunden antworten.",
  };
  return messages[language] || messages.en;
}

function getConfirmationSubject(language: string): string {
  const subjects: Record<string, string> = {
    en: "Thank you for contacting KLUGSYS",
    ar: "شكراً لتواصلك مع كلوجسيس",
    de: "Vielen Dank für Ihre Kontaktaufnahme mit KLUGSYS",
  };
  return subjects[language] || subjects.en;
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function PUT() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
