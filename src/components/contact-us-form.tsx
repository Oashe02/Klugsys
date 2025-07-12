"use client";
import { getCountryCallingCode } from "react-phone-number-input";
import { INFO_EMAIL, TOLL_FREE_NUMBER } from "@/lib/constants";
import { Mail, Phone, Send, Loader2, AlertCircle } from "lucide-react";
import { EmailRequestBody } from "@/app/api/email/route";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "./ui/phone-input";
import { Label } from "@/components/ui/label";
import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ContactUsForm() {
  const t = useTranslations();
  const data: LangType["Homepage"]["ContactUsForm"] = t.raw(
    "Homepage.ContactUsForm",
  );
  return (
    <div className="overflow-hidden px-4 py-12 md:py-16">
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3
            id="contact-us"
            className="mx-auto max-w-2xl text-muted-foreground"
          >
            {data.subTitle}
          </h3>
        </div>

        <div className="grid items-start gap-4 sm:gap-8 md:grid-cols-2">
          <ContactComponent />
          <Card className="rounded-md border-0 bg-card shadow">
            <CardHeader className="pb-2.5 sm:pb-3.5">
              <CardTitle>{data.card2.contactInfo.title}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                {data.card2.contactInfo.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid w-full gap-y-2 sm:grid-cols-1">
                <div className="flex items-start gap-4">
                  <Mail className="mt-1 text-lg" />
                  <div>
                    <p className="font-medium">
                      {data.card2.contactInfo.email.label}
                    </p>
                    <a
                      href={`mailto:${INFO_EMAIL}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {INFO_EMAIL}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="mt-1 text-lg" />
                  <div>
                    <p className="font-medium">
                      {data.card2.contactInfo.phone.label}
                    </p>
                    <a
                      href={`tel:${TOLL_FREE_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {TOLL_FREE_NUMBER.replace(/(.{3})/g, "$1 ")}
                    </a>
                  </div>
                </div>
              </div>
              <hr />
              <div className="space-y-2">
                <CardTitle className="text-lg font-semibold">
                  {data.card2.officeHours.title}
                </CardTitle>
                <CardDescription className="text-sm">
                  {data.card2.officeHours.description}
                </CardDescription>
                <div className="flex justify-between text-sm">
                  <span>{data.card2.officeHours.hours.opened.label}:</span>
                  <span>{data.card2.officeHours.hours.opened.time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>{data.card2.officeHours.hours.closed.label}:</span>
                  <span>{data.card2.officeHours.hours.closed.time}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function ContactComponent({
  className,
  contact,
}: {
  className?: string;
  contact?: LangType["Navbar"]["contactForm"];
}) {
  const t = useTranslations();
  const data: LangType["Homepage"]["ContactUsForm"] = t.raw(
    "Homepage.ContactUsForm",
  );

  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("+966");
  const [dataConsentChecked, setDataConsentChecked] = useState(false);
  const [marketingConsentChecked, setMarketingConsentChecked] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset consent error
    setConsentError(false);

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const phoneNumber = (countryCode +
      " " +
      formData.get("phoneNumber")) as string;
    const message = formData.get("message") as string;

    // Validate required fields
    if (!firstName || !lastName || !email || !phoneNumber || !message) {
      return toast.error("Please fill all the required fields");
    }

    // Validate data consent (required)
    if (!dataConsentChecked) {
      setConsentError(true);
      toast.error("You must consent to data processing to submit this form");
      // Scroll to consent section
      document.getElementById("consent-section")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    const reqBody = {
      firstName,
      lastName,
      email,
      phoneNumber,
      message,
      dataConsent: true,
      marketingConsent: marketingConsentChecked,
      timestamp: new Date().toISOString(),
    };

    let success = false;

    console.table(reqBody);
    try {
      setLoading(true);
      await SendMail(reqBody);

      toast.success("Thank you for your message!", {
        description: `We'll respond to your inquiry at ${email} within one business day.`,
      });
      success = true;
    } catch (error) {
      console.error(error);
      const errData = (error as { data?: { message?: string } })?.data;
      toast.error("Something went wrong", {
        description: errData?.message || "Please try again later",
      });
    } finally {
      setLoading(false);
    }

    if (success) {
      (e.target as any).reset();
      setDataConsentChecked(false);
      setMarketingConsentChecked(false);
      setConsentError(false);
    }
  };

  async function SendMail(
    reqBody: EmailRequestBody & {
      dataConsent: boolean;
      marketingConsent: boolean;
      timestamp: string;
    },
  ) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reqBody),
    });
    const data = await res.json();
    if (!res.ok) {
      throw { data };
    }
    return data;
  }

  return (
    <Card className={cn("rounded-md border-0 bg-card shadow", className)}>
      <CardHeader
        className={cn(contact?.header?.title && "w-full text-center")}
      >
        <CardTitle>{contact?.header?.title || data.card1.title}</CardTitle>
        <CardDescription>
          {contact?.header?.description || data.card1.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* First row: First Name and Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">
                {data.card1.firstName} <span className="text-red-500">*</span>
              </Label>
              <Input
                className="rounded-[2px]"
                id="firstName"
                name="firstName"
                placeholder={data.card1.firstNamePlaceholder}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">
                {data.card1.lastName} <span className="text-red-500">*</span>
              </Label>
              <Input
                className="rounded-[2px]"
                id="lastName"
                name="lastName"
                placeholder={data.card1.lastNamePlaceholder}
                required
              />
            </div>
          </div>

          {/* Second row: Email and Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">
                {data.card1.email} <span className="text-red-500">*</span>
              </Label>
              <Input
                className="rounded-[2px]"
                id="email"
                name="email"
                type="email"
                placeholder={data.card1.emailPlaceholder}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">
                {data.card1.phone} <span className="text-red-500">*</span>
              </Label>
              <div dir="ltr" className="font-codecPro">
                <PhoneInput
                  onCountryChange={(code) => {
                    if (code) {
                      setCountryCode(`+${getCountryCallingCode(code)}`);
                    }
                  }}
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder={data.card1.phonePlaceholder}
                  required
                  defaultCountry="SA"
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          {/* Third row: Message */}
          <div className="space-y-2">
            <Label htmlFor="message">
              {data.card1.message} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder={data.card1.messagePlaceholder}
              className="min-h-[120px] rounded-[2px]"
              required
            />
          </div>

          {/* GDPR Consent Section */}
          <div
            id="consent-section"
            className="space-y-4 rounded-lg border bg-muted/50 p-4"
          >
            {/* Required Data Processing Consent */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="dataConsent"
                  checked={dataConsentChecked}
                  onChange={(e) => {
                    setDataConsentChecked(e.target.checked);
                    if (e.target.checked) {
                      setConsentError(false);
                    }
                  }}
                  className={cn(
                    "mt-1 h-4 w-4 rounded border-gray-300 text-persian-blue focus:ring-persian-blue",
                    consentError && "border-red-500 ring-red-500",
                  )}
                  required
                />
                <div className="text-sm">
                  <Label
                    htmlFor="dataConsent"
                    className="font-medium text-foreground"
                  >
                    Data Processing Consent{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    I consent to KLUGSYS UG processing my personal data (name,
                    email, company details, phone number, and message) for:
                  </p>
                  <ul className="ml-4 mt-2 list-disc text-muted-foreground">
                    <li>
                      Responding to my inquiry and providing requested
                      information
                    </li>
                    <li>
                      Scheduling consultations and follow-up communications
                    </li>
                    <li>
                      Providing information about relevant KLUGSYS services
                    </li>
                  </ul>
                  <p className="mt-2 text-muted-foreground">
                    I understand that my data will be stored securely, not
                    shared with third parties, and I can withdraw this consent
                    at any time by emailing{" "}
                    <a
                      href="mailto:privacy@klugsys.com"
                      className="text-persian-blue hover:underline"
                    >
                      privacy@klugsys.com
                    </a>
                    . For full details, see our{" "}
                    <a
                      href="/privacy-policy"
                      target="_blank"
                      className="text-persian-blue hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>
              </div>

              {/* Error message for consent */}
              {consentError && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-700">
                    You must consent to data processing to submit this form.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* Optional Marketing Consent */}
            <div className="border-t pt-4">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="marketingConsent"
                  checked={marketingConsentChecked}
                  onChange={(e) => setMarketingConsentChecked(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-persian-blue focus:ring-persian-blue"
                />
                <div className="text-sm">
                  <Label
                    htmlFor="marketingConsent"
                    className="font-medium text-foreground"
                  >
                    Marketing Communications (Optional)
                  </Label>
                  <p className="mt-1 text-muted-foreground">
                    I would like to receive updates about KLUGSYS services,
                    insights, whitepapers, and webinars via email. I can
                    unsubscribe at any time.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full rounded bg-persian-blue hover:bg-persian-blue/90"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 size-5 animate-spin" />
                {data.card1.sending}
              </>
            ) : (
              <>
                <Send className="mr-2 size-5" />
                {data.card1.send}
              </>
            )}
          </Button>

          {/* Legal Links */}
          <div className="text-center text-xs text-muted-foreground">
            <a
              href="/privacy-policy"
              target="_blank"
              className="mx-2 hover:text-persian-blue hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              target="_blank"
              className="mx-2 hover:text-persian-blue hover:underline"
            >
              Terms of Service
            </a>
            <a
              href="/cookie-policy"
              target="_blank"
              className="mx-2 hover:text-persian-blue hover:underline"
            >
              Cookie Policy
            </a>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
