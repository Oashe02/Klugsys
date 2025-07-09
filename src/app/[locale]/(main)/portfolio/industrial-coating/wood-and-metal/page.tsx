"use client";
import BestallWoodStains from "./bestall-wood-stains";
import BestallColorRange from "./bestall-color-range";
import WoodAndMetalHero from "./wood-and-metal-hero";
import DyrupColorRange from "./dyrup-color-range";
import DyrupWoodStains from "./dyrup-wood-stains";
import ADColorRange from "./ad-color-range";
import ADWoodStains from "./ad-wood-stains";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

export default function WoodAndMetal() {
  const t = useTranslations();
  const data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"] =
    t.raw("PortfolioPage.industrialCoating.WoodAndMetal");
  return (
    <div className="relative w-full">
      <WoodAndMetalHero data={data.WoodAndMetalHero} />
      <DyrupColorRange data={data.DyrupColorRange} />
      <DyrupWoodStains data={data.DyrupWoodStains} />
      <ADColorRange data={data.ADColorRange} />
      <ADWoodStains data={data.ADWoodStains} />
      <BestallColorRange data={data.BestallColorRange} />
      <BestallWoodStains data={data.BestallWoodStains} />
    </div>
  );
}
