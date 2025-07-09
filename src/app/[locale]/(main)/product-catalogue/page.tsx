import ProductCataloguePage from './ProductCataloguePage'


// app/en/product-catalogue/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Catalogue ",
  description:
    "Browse Univest’s complete product catalogue featuring decorative paints, industrial coatings, adhesives, and specialty finishes. Discover quality you can trust.",
  keywords: [
    "Univest product catalogue",
    "paint catalogue Saudi Arabia",
    "decorative paints",
    "industrial coatings",
    "adhesives",
    "Univest paints brochure",
    "Saudi Arabia paint brands",
  ],
  alternates: {
    canonical: "https://univest.com.sa/en/product-catalogue/",
    languages: {
      en: "https://univest.com.sa/en/product-catalogue/",
      ar: "https://univest.com.sa/ar/product-catalogue/",
      "x-default": "https://univest.com.sa/en/product-catalogue/",
    },
  },
  openGraph: {
    title: "Product Catalogue ",
    description:
      "Explore Univest’s full catalogue of high-quality paints, coatings, and adhesives. A trusted choice for homes, industries, and commercial applications.",
    url: "https://univest.com.sa/en/product-catalogue/",
    siteName: "Univest Paints",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Paint Product Catalogue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Catalogue ",
    description:
      "Discover Univest’s extensive product range including decorative paints, epoxy flooring, wood finishes, and more. Download our full catalogue.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
  },
};


const Page = () => {
  return (
    <ProductCataloguePage />
  )
}

export default Page