// "use client";
// import { PRODUCT_CATALOGUE_2D } from "@/lib/assests";
// import Link from "@/components/locale-link";
// import { useTranslations } from "next-intl";
// import { LangType } from "@/types/lang";

// export default function ProductCataloguePage() {
//   const t = useTranslations();
//   const data: LangType["ProductCataloguePage"] = t.raw("ProductCataloguePage");
//   return (
//     <section className="mx-auto max-w-7xl px-4 py-8">
//       <div className="mb-8 mt-5 text-center">
//         <h2 className="mb-4 text-4xl text-accent-foreground md:text-5xl">
//           {data.title.first}{" "}
//           <span className="font-bold text-persian-blue dark:text-pigment-green">
//             {data.title.second}
//           </span>{" "}
//           {data.title.third}
//         </h2>
//         <p className="mx-auto max-w-2xl text-muted-foreground">
//           {data.subTitle}
//         </p>
//       </div>
//       <div className="flex flex-wrap justify-between gap-1">
//         {PRODUCT_CATALOGUE_2D.map((product, index) => (
//           <Link
//             href={`/product-catalogue/${product.pdf.toLowerCase()}`}
//             passHref
//             className="relative overflow-hidden transition-all duration-300 hover:scale-[.97] hover:shadow-2xl"
//             key={index}
//           >
//             {/* eslint-disable-next-line @next/next/no-img-element */}
//             <img
//               src={product.image}
//               alt={`${product.title} preview`}
//               className="h-52 w-min object-cover"
//             />
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }


"use client"
import { PRODUCT_CATALOGUE_2D } from "@/lib/assests"
import { useTranslations } from "next-intl"
import type { LangType } from "@/types/lang"
import CatalogueGrid from "@/components/catalogue-grid"

export default function ProductCataloguePage() {
  const t = useTranslations()
  const data: LangType["ProductCataloguePage"] = t.raw("ProductCataloguePage")

  const items = PRODUCT_CATALOGUE_2D.map((product) => ({
    title: product.title,
    image: product.image,
    pdf: product.pdf,
  }))

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-4xl font-semibold text-accent-foreground md:text-5xl">
          {data.title.first}{" "}
          <span className="font-bold text-persian-blue dark:text-pigment-green">{data.title.second}</span>{" "}
          {data.title.third}
        </h2>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground">{data.subTitle}</p>
      </div>

      <CatalogueGrid items={items} />
    </section>
  )
}
