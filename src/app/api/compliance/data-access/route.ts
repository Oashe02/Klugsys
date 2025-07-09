// app/api/compliance/data-access/route.js
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

export async function POST(request: any) {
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
        requestType: "access",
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

    // 3. Collect all user data
    const userData = await collectUserData(email);

    // 4. Update audit record
    await prisma.complianceAudit.update({
      where: { id: auditRecord.id },
      data: {
        status: "completed",
        processedAt: new Date(),
        responseData: userData,
      },
    });

    // 5. Log the data access
    await prisma.log.create({
      data: {
        name: "gdpr_data_access",
        value: {
          email,
          timestamp: new Date().toISOString(),
          dataExported: true,
          recordCount: userData.totalRecords,
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: userData,
      message: "Personal data exported successfully",
    });
  } catch (error) {
    console.error("Data access error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function collectUserData(email: string): Promise<{
  userEmail: string;
  exportedAt: string;
  totalRecords: number;
  data: {
    contactSubmissions: any[];
    consents: any[];
    processingActivities: any[];
  };
}> {
  // Collect all data associated with the email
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
      consentGiven: true,
      consentTimestamp: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  const userConsents = await prisma.userConsent.findMany({
    where: { email },
    select: {
      id: true,
      consentType: true,
      consentGiven: true,
      consentTimestamp: true,
      consentWithdrawn: true,
      withdrawalTimestamp: true,
      consentVersion: true,
      country: true,
      framework: true,
      purposes: true,
      dataTypes: true,
      retentionPeriod: true,
      createdAt: true,
      updatedAt: true,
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
    totalRecords:
      contactSubmissions.length + userConsents.length + processingLogs.length,
    data: {
      contactSubmissions: contactSubmissions,
      consents: userConsents,
      processingActivities: processingLogs,
    },
  };
}
