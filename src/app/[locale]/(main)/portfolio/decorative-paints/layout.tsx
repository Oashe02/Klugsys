"use client";
import { AnimatedNavItem } from "@/components/animated-nav-item";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

export default function DecorativePaintsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations();
  const data: LangType["PortfolioPage"]["decorativePaints"]["note"] = t.raw(
    "PortfolioPage.decorativePaints.note",
  );
  return (
    <>
      {children}
      <div className="mx-auto max-w-7xl px-4 py-10 text-muted-foreground">
        <span className="font-bold uppercase tracking-wider text-destructive">
          {data.title}
        </span>
        <p>{data.description}</p>
        <div>
          {data.more}{" "}
          <AnimatedNavItem
            href="/product-catalogue"
            title={data.linkTitle}
            className="w-max"
          />
        </div>
      </div>
    </>
  );
}
