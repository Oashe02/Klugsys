"use client";

import { TRANSPARENT_LOGO_FOOTER } from "@/lib/assests";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import Image from "next/image";
import PrivacyRights from "@/components/PrivacyRights";

export default function PrivacyPolicy() {
  const t = useTranslations();
  const data: LangType["PrivacyPolicyPage"] = t.raw("PrivacyPolicyPage");

  return (
    <section className="w-full px-4 py-12 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <Image
          src={TRANSPARENT_LOGO_FOOTER}
          sizes="100vw"
          width={0}
          height={0}
          alt="logo"
          className="mx-auto w-full max-w-40 object-cover dark:invert dark:saturate-0"
        />
        <h2 className="my-10 font-poppins text-2xl font-semibold sm:text-2xl lg:text-3xl">
          {data.privacyPolicy}
        </h2>
        <ul className="space-y-5 sm:space-y-7 md:space-y-10">
          {data.policies.map((section, index) => (
            <li key={index}>
              <h2 className="mb-1 text-lg font-semibold uppercase sm:mb-2">
                {section.section}
              </h2>
              <ul className="list-disc pl-6">
                {section.points.map((point, idx) => (
                  <li key={idx} className="text-justify text-muted-foreground">
                    {point}
                  </li>
                ))}
              </ul>
              <hr className="my-2 sm:my-4" />
            </li>
          ))}
        </ul>

        <div className="privacy-rights-component">
          <h3 className="component-title">Exercise Your Rights</h3>
          <PrivacyRights />
        </div>
      </div>
    </section>
  );
}
