import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, verificationCode } = await request.json();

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
        requestType: "portability",
        status: "pending",
        expiresAt: { gt: new Date() },
      },
    });

    if (!auditRecord) {
      return NextResponse.json(
        { error: "Invalid or expired verification code" },
        { status: 400 },
      );
    }

    // 3. Collect user data for portability
    const userData = await collectUserData(email);

    // 4. Update audit record
    await prisma.complianceAudit.update({
      where: { id: auditRecord.id },
      data: {
        status: "completed",
        processedAt: new Date(),
        responseData: userData, // Store data reference or summary for audit
      },
    });

    // 5. Log the portability request
    await prisma.log.create({
      data: {
        name: "gdpr_data_portability",
        value: {
          email,
          timestamp: new Date().toISOString(),
          dataExported: true,
          recordCount: userData.totalRecords,
        },
      },
    });

    // Return data for download or direct access
    return NextResponse.json({
      success: true,
      data: userData,
      message: "Personal data exported for portability successfully",
    });
  } catch (error) {
    console.error("Data portability error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}

// Helper function to collect user data (similar to data-access)
async function collectUserData(email: string) {
  const contactSubmissions = await prisma.contactSubmission.findMany({
    where: { email },
    select: {
      id: true,
      submissionId: true,
      name: true,
      email: true,
      company: true,
      industry: true,
      message: true,
      language: true,
      country: true,
      complianceFramework: true,
      createdAt: true,
    },
  });

  const userConsents = await prisma.userConsent.findMany({
    where: { email },
    select: {
      id: true,
      consentType: true,
      createdAt: true,
      withdrawnAt: true,
    },
  });

  const processingLogs = await prisma.dataProcessingLog.findMany({
    where: { userEmail: email },
    select: {
      id: true,
      activity: true,
      dataType: true,
      purpose: true,
      legalBasis: true,
      complianceFramework: true,
      createdAt: true,
    },
  });

  return {
    userEmail: email,
    exportedAt: new Date().toISOString(),
    totalRecords: contactSubmissions.length + userConsents.length + processingLogs.length,
    data: {
      contactSubmissions,
      consents: userConsents,
      processingActivities: processingLogs,
    },
  };
}
