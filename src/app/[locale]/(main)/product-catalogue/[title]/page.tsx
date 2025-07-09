// // src/app/[locale]/product-catalogue/[title]/page.tsx
// import { PRODUCT_CATALOGUE_2D } from "@/lib/assests";
// import FlipbookPageClient from "./flip-book-page";
// import { notFound } from "next/navigation";

// const pdfs = PRODUCT_CATALOGUE_2D.map((item) => item.pdf);

// export function generateStaticParams() {
//   return pdfs.map((pdf) => ({ title: pdf.toLowerCase() }));
// }

// export default function FlipbookPage({
//   params: { title },
// }: {
//   params: { title: string };
// }) {
//   if (!pdfs.includes(title)) {
//     notFound();
//   }
//   return <FlipbookPageClient title={title} />;
// }



// first 
// src/app/[locale]/product-catalogue/[title]/page.tsx
import { PRODUCT_CATALOGUE_2D } from "@/lib/assests"
import FlipbookPageClient from "./flip-book-page"
import { notFound } from "next/navigation"

// Get all PDF identifiers
const pdfs = PRODUCT_CATALOGUE_2D.map((item) => {
  // For URLs (specifically the Diyar catalog), use a special identifier
  if (item.pdf.startsWith("http")) {
    return "diyar"
  }
  return item.pdf.toLowerCase()
})

export function generateStaticParams() {
  return pdfs.map((pdf) => ({ title: pdf }))
}

export default function FlipbookPage({
  params: { title },
}: {
  params: { title: string }
}) {
  // Special case for Diyar
  if (title === "diyar") {
    return <FlipbookPageClient title="diyar" />
  }

  // For other PDFs, check if they exist in the array
  if (!pdfs.includes(title.toLowerCase())) {
    notFound()
  }

  return <FlipbookPageClient title={title} />
}
