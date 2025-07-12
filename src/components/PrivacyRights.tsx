"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  FileText,
  Trash2,
  Download,
  Mail,
  CheckCircle,
  AlertTriangle,
  X,
  Loader2,
  Info,
  Scale,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ApiResult {
  success: boolean;
  message?: string;
  requestId?: string;
  error?: string;
}

interface StatusState {
  type: "success" | "error";
  message: string;
  requestId?: string;
  requestType?: string;
}

async function requestPrivacyAction(
  email: string,
  requestType: "access" | "deletion" | "portability",
  language: string = "en",
): Promise<ApiResult> {
  try {
    const response = await fetch("/api/compliance/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        requestType,
        language,
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || `Failed to request ${requestType}`);
    }
    return {
      success: true,
      message: result.message,
      requestId: result.requestId,
    };
  } catch (error: unknown) {
    const errMsg =
      error instanceof Error ? error.message : "Failed to process request";
    console.error(`Privacy request error [${requestType}]:`, error);
    return {
      success: false,
      error: errMsg,
    };
  }
}

interface PrivacyRightsProps {
  language?: string;
}

export default function PrivacyRights({ language = "en" }: PrivacyRightsProps) {
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);
  const [activeRequest, setActiveRequest] = useState<string | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  const t = useTranslations("PrivacyRights");
  const isRTL = language === "ar";

  // Auto-hide status messages after 10 seconds
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => {
        setStatus(null);
        setShowSteps(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleRequest = async (requestType: string) => {
    if (!email.trim()) {
      setStatus({ type: "error", message: t("emailRequired") });
      return;
    }
    if (!validateEmail(email)) {
      setStatus({ type: "error", message: t("invalidEmail") });
      return;
    }

    setIsProcessing(true);
    setActiveRequest(requestType);
    setStatus(null);

    try {
      let result: ApiResult | undefined;
      if (["access", "deletion", "portability"].includes(requestType)) {
        result = await requestPrivacyAction(
          email,
          requestType as any,
          language,
        );
      } else {
        setStatus({ type: "error", message: t("errorMessage") });
        setIsProcessing(false);
        setActiveRequest(null);
        return;
      }

      if (result && result.success) {
        setStatus({
          type: "success",
          message: result.message || t("verificationSent"),
          requestId: result.requestId,
          requestType,
        });
        setEmail("");
        setShowSteps(true);
        if (typeof window !== "undefined" && "gtag" in window) {
          (window as any).gtag("event", "privacy_request", {
            event_category: "Privacy",
            event_label: requestType,
          });
        }
      } else if (result) {
        setStatus({
          type: "error",
          message: result.error || t("errorMessage"),
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: t("errorMessage"),
      });
    } finally {
      setIsProcessing(false);
      setActiveRequest(null);
    }
  };

  const getButtonText = (requestType: string): string => {
    if (isProcessing && activeRequest === requestType) {
      if (requestType === "access") return t("dataAccess.processing");
      if (requestType === "deletion") return t("dataDeletion.processing");
      if (requestType === "portability") return t("dataPortability.processing");
    }
    if (requestType === "access") return t("dataAccess.button");
    if (requestType === "deletion") return t("dataDeletion.button");
    if (requestType === "portability") return t("dataPortability.button");
    return "";
  };

  const closeAlert = () => {
    setStatus(null);
    setShowSteps(false);
  };

  return (
    <div
      className={cn(
        "min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 lg:p-8",
        isRTL && "rtl",
      )}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        {/* Status Alert */}
        {status && (
          <Alert
            className={cn(
              "mb-8 duration-500 animate-in slide-in-from-top-4",
              status.type === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-800",
            )}
          >
            <div className="flex items-start gap-3">
              {status.type === "success" ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-red-600" />
              )}
              <div className="flex-1">
                <AlertDescription className="text-sm font-medium">
                  {status.message}
                </AlertDescription>
                {status.requestId && (
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="font-medium">Request ID:</span>
                    <Badge variant="outline" className="font-mono text-xs">
                      {status.requestId}
                    </Badge>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeAlert}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </Alert>
        )}

        {/* Email Input Section */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              {t("emailLabel")}
            </CardTitle>
            <CardDescription>
              Enter your email address to submit a privacy request
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="privacy-email" className="text-sm font-medium">
                {t("emailLabel")} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="privacy-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                disabled={isProcessing}
                className="h-12 text-base"
                autoComplete="email"
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Rights Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Data Access Card */}
          <Card className="group relative overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <CardHeader className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <FileText className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">{t("dataAccess.title")}</CardTitle>
              <CardDescription className="text-sm">
                {t("dataAccess.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <Button
                onClick={() => handleRequest("access")}
                disabled={isProcessing}
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                {isProcessing && activeRequest === "access" && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {getButtonText("access")}
              </Button>
            </CardContent>
          </Card>

          {/* Data Deletion Card */}
          <Card className="group relative overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <CardHeader className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 text-red-600">
                <Trash2 className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">
                {t("dataDeletion.title")}
              </CardTitle>
              <CardDescription className="text-sm">
                {t("dataDeletion.description")}
              </CardDescription>
              <Badge variant="destructive" className="mt-2 w-fit text-xs">
                <AlertTriangle className="mr-1 h-3 w-3" />
                {t("dataDeletion.warning")}
              </Badge>
            </CardHeader>
            <CardContent className="relative">
              <Button
                onClick={() => handleRequest("deletion")}
                disabled={isProcessing}
                variant="destructive"
                className="w-full"
                size="lg"
              >
                {isProcessing && activeRequest === "deletion" && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {getButtonText("deletion")}
              </Button>
            </CardContent>
          </Card>

          {/* Data Portability Card */}
          <Card className="group relative overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:col-span-2 lg:col-span-1">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <CardHeader className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Download className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">
                {t("dataPortability.title")}
              </CardTitle>
              <CardDescription className="text-sm">
                {t("dataPortability.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <Button
                onClick={() => handleRequest("portability")}
                disabled={isProcessing}
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {isProcessing && activeRequest === "portability" && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {getButtonText("portability")}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Success Instructions */}
        {showSteps && status?.type === "success" && (
          <Card className="mb-8 border-green-200 bg-green-50 shadow-lg duration-500 animate-in slide-in-from-bottom-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                {t("whatHappensNext")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {t.raw(status.requestType === "portability" ? "portabilitySteps" : status.requestType === "deletion" ? "deletionSteps" : "accessSteps").map((step: string, index: number) => (
                  <li key={index} className="flex gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <p className="flex-1 text-sm text-green-800">{step}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        )}

        {/* Legal Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-purple-600" />
              {t("legalBasis")}
            </CardTitle>
            <CardDescription>
              Your rights are protected under international data protection laws
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                <Badge className="bg-blue-600">GDPR</Badge>
                <p className="flex-1 text-sm text-blue-800">{t("gdprInfo")}</p>
              </div>
              <div className="flex items-start gap-4 rounded-lg border border-purple-200 bg-purple-50 p-4">
                <Badge className="bg-purple-600">PDPL</Badge>
                <p className="flex-1 text-sm text-purple-800">
                  {t("pdplInfo")}
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Info className="h-4 w-4" />
              <span>
                All requests are processed within 30 days as required by
                applicable data protection laws.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
