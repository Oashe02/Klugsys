"use client";
import InteriorPaintColorTabs from "./interior-colors-tabs";
import { INTERIOR_PAINTING } from "@/lib/assests";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import ImagesTabs from "../images-tabs";
import Image from "next/image";

export default function InteriorPaint() {
  const t = useTranslations();
  const data: LangType["PortfolioPage"]["decorativePaints"]["tabs"]["interior"] =
    t.raw("PortfolioPage.decorativePaints.tabs.interior");
  const imagesTabsItems = data.imagesTabsItems;
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative mx-auto aspect-[2/1] w-full max-w-7xl overflow-hidden rounded-lg">
        <Image
          src={INTERIOR_PAINTING}
          alt="Interior Painting"
          fill
          sizes="(max-width: 768px) 75vw, 100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <h2 className="text-center text-4xl font-bold text-white md:text-6xl">
            {data.heroTitle}
          </h2>
        </div>
      </div>
      <div className="group relative mt-10 flex w-full select-none justify-center md:mt-16">
        <video
          src="/assets/videos/moving-paint-2.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="aspect-[2/1] w-full min-w-[100vw] object-cover md:aspect-[3/1]"
        />
        <div className="absolute flex h-full min-w-[100vw] items-center justify-center bg-white opacity-0 mix-blend-screen transition-all duration-300 group-hover:opacity-100 dark:bg-black dark:mix-blend-darken">
          <span className="font-poppins text-[19vw] uppercase [font-weight:900]">
            {data.title}
          </span>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl">
        <div className="mb-10 text-center">
          <h2
            className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl"
            id="interior-colors-tabs"
          >
            {data.InteriorPaintColorTabsTitle}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.InteriorPaintColorTabsSubTitle}
          </p>
        </div>
        <InteriorPaintColorTabs />
      </div>
      <div className="mt-24" id="interior-images-tabs">
        <div className="mx-auto mb-10 max-w-7xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.ImagesTabsTitle}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.ImagesTabsSubTitle}
          </p>
        </div>
        <div className="container mx-auto">
          <ImagesTabs tabItems={imagesTabsItems} page="interior" />
        </div>
      </div>
    </div>
  );
}
