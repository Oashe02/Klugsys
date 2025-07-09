"use client";
import { PRODUCT_CATALOGUE_2D } from "@/lib/assests";
import CatalogueGrid from "./catalogue-grid";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

const items = PRODUCT_CATALOGUE_2D.map((p) => {
  return {
    title: p.title,
    image: p.image,
    pdf: p.pdf,
  };
});
export default function ProductCatalogue() {
  const t = useTranslations();
  const data: LangType["Homepage"]["ProductCatalogue"] = t.raw(
    "Homepage.ProductCatalogue",
  );
  return (
    <section className="px-4 pt-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </div>
        <CatalogueGrid items={items} />
      </div>
    </section>
  );
}
