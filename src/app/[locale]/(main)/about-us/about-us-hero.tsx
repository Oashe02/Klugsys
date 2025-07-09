"use client";
import { LangType } from "@/types/lang";
import Image from "next/image";

export default function HeroSection({
  backgroundSrc,
  heroData,
}: {
  backgroundSrc: string;
  heroData: LangType["AboutUsPage"]["hero"];
}) {
  return (
    <section className="group relative flex h-[50vh] items-center justify-center">
      <Image
        src={backgroundSrc}
        alt="Hero background"
        fill
        sizes="(max-width: 768px) 75vw, 100vw"
        className="object-cover brightness-75 transition-all group-hover:brightness-50"
      />
      <div className="relative z-10 text-center">
        <h2 className="mb-4 text-4xl font-bold uppercase text-white md:text-6xl">
          {heroData.title}
        </h2>
        <h3 className="text-xl text-white md:text-2xl">{heroData.subTitle}</h3>
      </div>
    </section>
  );
}
