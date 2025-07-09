"use client";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import Link from "@/components/locale-link";
import { ArrowRight } from "lucide-react";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  EXTERIOR_PAINTING,
  INTERIOR_PAINTING,
  INDUSTRIAL_COATING_2,
} from "@/lib/assests";
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";

const sources = [
  {
    src: INTERIOR_PAINTING,
    href: "/portfolio/decorative-paints/?tab=interior",
  },
  {
    src: EXTERIOR_PAINTING,
    href: "/portfolio/decorative-paints/?tab=exterior",
  },
  {
    src: INDUSTRIAL_COATING_2,
    href: "/portfolio/industrial-coating",
  },
];

export default function WhatWeOffer() {
  const t = useTranslations();
  const data: LangType["Homepage"]["WhatWeOffer"] =
    t.raw(`Homepage.WhatWeOffer`);

  const images = sources.map((d, index) => ({
    title: data.data[index].title,
    href: d.href,
    src: d.src,
  }));
  return (
    <section id="what-we-offer" className="pt-12 md:pt-16">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h4 className="mb-10 text-3xl font-bold md:text-4xl lg:text-5xl">
          {data.subTitle}
        </h4>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {images.map((image, index) => (
            <AnimatedImage key={index} image={image} />
          ))}
        </div>
      </div>
      <div className="group relative my-8 flex w-full select-none justify-center overflow-hidden md:my-12">
        <video
          src="/assets/videos/moving-paint-2.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="aspect-[3/1] w-full min-w-[100vw] object-cover md:aspect-[4/1]"
        />
        <h1 className="sr-only">{t("Homepage.heading")}</h1>
        <div className="opacitys-0 absolute flex h-full min-w-[100vw] items-center justify-center bg-white opacity-100 mix-blend-screen transition-all duration-300 dark:bg-black dark:mix-blend-darken">
          <span className="font-poppins text-[21vw] uppercase [font-weight:900]">
            UNIVEST
          </span>
        </div>
      </div>
    </section>
  );
}

export function AnimatedImage({
  image,
}: {
  image: { src: string; title: string; href: string };
}) {
  const { locale } = useParams();
  return (
    <Link href={image.href} className="group relative w-full overflow-hidden">
      <div className="mb-4 overflow-hidden">
        <Image
          src={image.src}
          alt={image.title.slice(0, 20)}
          width={500}
          height={500}
          className="aspect-[6/5] w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="flex justify-between">
        <h2
          className={cn(
            "mb-4 text-2xl font-semibold transition-all duration-500 ease-in-out",
            locale === "ar"
              ? "-mr-9 group-hover:mr-0"
              : "-ml-9 group-hover:ml-0",
          )}
        >
          {image.title}
        </h2>
        <ArrowRight
          strokeWidth={1}
          size={30}
          className={cn(
            "rounded-full border p-1 transition-all duration-500 group-hover:border-foreground",
            locale === "ar" && "rotate-180",
          )}
        />
      </div>
      <span
        className={cn(
          "absolute bottom-0 h-[1px] w-0 rounded-sm bg-foreground transition-all duration-500 ease-in-out group-hover:w-full",
          locale === "ar" ? "right-0" : "left-0",
        )}
      ></span>
    </Link>
  );
}
