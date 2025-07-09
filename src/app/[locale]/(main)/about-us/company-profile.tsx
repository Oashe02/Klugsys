"use client";
import { LangType } from "@/types/lang";

export default function CompanyProfileSection({
  companyProfile,
}: {
  companyProfile: LangType["AboutUsPage"]["companyProfile"];
}) {
  return (
    <section className="px-4 pt-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-3xl font-bold">{companyProfile.title}</h2>
        <h3 className="mb-4">{companyProfile.subTitle}</h3>
      </div>
    </section>
  );
}
