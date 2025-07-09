"use client";
import { getCountryCallingCode } from "react-phone-number-input";
import { INFO_EMAIL, TOLL_FREE_NUMBER } from "@/lib/constants";
import { Mail, Phone, Send, Loader2 } from "lucide-react";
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const phoneNumber = (countryCode +
      " " +
      formData.get("phoneNumber")) as string;
    const message = formData.get("message") as string;

    if (!firstName || !lastName || !email || !phoneNumber || !message) {
      return toast.error("Please fill all the fields");
    }
    const reqBody = { firstName, lastName, email, phoneNumber, message };
    let success = false;

    console.table(reqBody);
    try {
      setLoading(true);
      await SendMail(reqBody);

      toast.success("Thank you for signing up!", {
        description: `You will receive our newsletter shortly at ${email}`,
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
    if (success) (e.target as any).reset();
  };

  async function SendMail(reqBody: EmailRequestBody) {
    const res = await fetch("/api/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reqBody),
    });
    const data = await res.json();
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
              <Label htmlFor="firstName">{data.card1.firstName}</Label>
              <Input
                className="rounded-[2px]"
                id="firstName"
                name="firstName"
                placeholder={data.card1.firstNamePlaceholder}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{data.card1.lastName}</Label>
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
              <Label htmlFor="email">{data.card1.email}</Label>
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
              <Label htmlFor="phoneNumber">{data.card1.phone}</Label>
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
            <Label htmlFor="message">{data.card1.message}</Label>
            <Textarea
              id="message"
              name="message"
              placeholder={data.card1.messagePlaceholder}
              className="min-h-[120px] rounded-[2px]"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full rounded bg-persian-blue"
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
        </form>
      </CardContent>
    </Card>
  );
}
