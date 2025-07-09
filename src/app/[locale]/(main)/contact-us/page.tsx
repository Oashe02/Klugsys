"use client";
import { ContactComponent } from "@/components/contact-us-form";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import {
  INFO_EMAIL,
  TOLL_FREE_NUMBER,
  WHATS_APP_NUMBER,
  EMBEDD_LOCATION_LINK,
} from "@/lib/constants";

export default function ContactUsPage() {
  const t = useTranslations();
  const data: LangType["Homepage"]["ContactUsForm"] = t.raw(
    "Homepage.ContactUsForm",
  );

  return (
    <section className="w-full px-4 pt-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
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

        {/* Left column: contact form */}
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          <ContactComponent />

          {/* Right column: contact info + single map */}
          <div>
            <Card className="rounded-md border-0 bg-card shadow">
              <CardContent className="h-full p-8">
                {/* Contact info */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Toll Free */}
                  <div className="flex items-start gap-1.5 md:gap-2.5">
                    <div className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-accent">
                      <Phone className="aspect-square min-h-5 min-w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {data.contactPage.tollFree}
                      </h3>
                      <a
                        href={`tel:${TOLL_FREE_NUMBER}`}
                        className="text-primary hover:underline"
                      >
                        {TOLL_FREE_NUMBER}
                      </a>
                    </div>
                  </div>

                  {/* Whatsapp */}
                  <div className="flex items-start gap-1.5 md:gap-2.5">
                    <div className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-accent">
                      <Phone className="aspect-square min-h-5 min-w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {data.contactPage.whatsapp}
                      </h3>
                      <a
                        href={`https://wa.me/${WHATS_APP_NUMBER.replace(
                          /[^0-9]/g,
                          "",
                        )}`}
                        className="text-primary hover:underline"
                        dir="ltr"
                      >
                        {WHATS_APP_NUMBER}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-1.5 md:gap-2.5">
                    <div className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-accent">
                      <Mail className="aspect-square min-h-5 min-w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {data.contactPage.email}
                      </h3>
                      <a
                        href={`mailto:${INFO_EMAIL}`}
                        className="text-primary hover:underline"
                      >
                        {INFO_EMAIL}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-1.5 md:gap-2.5">
                    <div className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-accent">
                      <MapPin className="aspect-square min-h-5 min-w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {data.contactPage.address.title}
                      </h3>
                      <p className="max-w-fit text-xs text-muted-foreground">
                        {data.contactPage.address.address}
                      </p>
                    </div>
                  </div>
                </div>

                <iframe
                  src={EMBEDD_LOCATION_LINK}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-5 min-h-[20em] w-full rounded-md"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
