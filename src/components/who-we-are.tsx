"use client";

import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { BRAND } from "@/lib/assests";
import Image from "next/image";

export default function WhoWeAre() {
  const t = useTranslations();
  const data: LangType["Homepage"]["WhoWeAre"] = t.raw("Homepage.WhoWeAre");
  return (
    <section className="px-4 py-12 md:py-16" id="who-we-are">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-center text-4xl font-bold uppercase md:hidden">
            {data.title}
          </h2>
          <Image
            src={BRAND}
            alt="Our Team"
            width={1000}
            height={800}
            className="w-full shadow-lg"
          />
        </div>
        <div>
          <h3 className="mb-3 hidden text-4xl font-bold uppercase md:block">
            {data.title}
          </h3>
          <h4 className="md:text-justify md:text-lg">{data.description}</h4>
        </div>
      </div>
    </section>
  );
}
