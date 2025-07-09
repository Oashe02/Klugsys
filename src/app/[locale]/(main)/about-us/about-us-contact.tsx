"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "@/components/locale-link";
import { LangType } from "@/types/lang";
import {
  INFO_EMAIL,
  LOCATION_LINK,
  TOLL_FREE_NUMBER,
  EMBEDD_LOCATION_LINK,
} from "@/lib/constants";

export default function ContactComponent({
  contact,
}: {
  contact: LangType["AboutUsPage"]["contact"];
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h3 className="mb-8 text-center text-3xl font-bold">
        {contact.contactTitle}
      </h3>
      <div className="lg:flex lg:gap-x-8">
        <div className="mb-8 lg:mb-0 lg:w-1/2">
          <div className="grid gap-4">
            <Card className="rounded-[1px]">
              <CardContent className="flex items-center gap-x-4 p-6">
                <Phone className="size-8 flex-shrink-0 text-foreground" />
                <div>
                  <h5 className="text-xl font-semibold">
                    {contact.numberTitle}
                  </h5>
                  <Link
                    target="_blank"
                    href={`tel:${TOLL_FREE_NUMBER}`}
                    className="text-muted-foreground transition-all hover:text-foreground"
                  >
                    {TOLL_FREE_NUMBER.replace(/(.{3})/g, "$1 ")}
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[1px]">
              <CardContent className="flex items-center gap-x-4 p-6">
                <Mail className="size-8 flex-shrink-0 text-foreground" />
                <div>
                  <h3 className="text-xl font-semibold">
                    {contact.emailTitle}
                  </h3>
                  <Link
                    target="_blank"
                    href={`mailto:${INFO_EMAIL}`}
                    className="text-muted-foreground transition-all hover:text-foreground"
                  >
                    {INFO_EMAIL}
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[1px]">
              <CardContent className="flex items-center gap-x-4 p-6">
                <MapPin className="size-8 flex-shrink-0 text-foreground" />
                <div>
                  <h3 className="text-xl font-semibold">
                    {contact.locationTitle}
                  </h3>
                  <Link
                    href={LOCATION_LINK}
                    target="_blank"
                    className="text-muted-foreground transition-all hover:text-foreground"
                  >
                    <p>{contact.location}</p>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="h-full min-h-[300px] w-full overflow-hidden rounded-[1px]">
            <iframe
              src={EMBEDD_LOCATION_LINK}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
