"use client";

import CoreValues from "@/components/core-values";
import Milestones from "@/components/milestone";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

export function OurJourney() {
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["OurJourney"] = t.raw(
    "AboutUsPage.OurJourney",
  );
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 md:py-16">
      <div className="mb-10 text-center">
        <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
          {data.title}
        </h2>
        <h3 className="mx-auto max-w-2xl text-muted-foreground">
          {data.subTitle}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <CoreValues className="lg:col-span-2" />
        <Milestones className="lg:col-span-3" />
      </div>
    </section>
  );
}
