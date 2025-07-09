"use client";
import { TRANSPARENT_LOGO_FOOTER } from "@/lib/assests";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import Image from "next/image";

export default function TermsAndConditions() {
  const t = useTranslations();
  const data: LangType["TermsAndConditionsPage"] = t.raw(
    "TermsAndConditionsPage",
  );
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
          {data.termsAndCondition}
        </h2>
        <ul className="space-y-5 sm:space-y-7 md:space-y-10">
          {data.terms.map((term, index) => (
            <li key={index}>
              <h2 className="mb-1 text-lg font-semibold sm:mb-2">
                {term.section}
              </h2>
              <p className="text-justify text-sm text-muted-foreground">
                {term.content}
              </p>
              <hr className="my-2 sm:my-4" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
