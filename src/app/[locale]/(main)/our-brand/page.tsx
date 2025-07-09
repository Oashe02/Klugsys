import OurBrand from './OurBrand';

// app/en/our-brand/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Brand",
  description:
    "Discover Univest’s family of brands delivering high-performance decorative paints, industrial coatings, and adhesives across Saudi Arabia. Trusted since 1976.",
  keywords: [
    "Univest brands",
    "DYRUP paints",
    "STIK-TITE adhesives",
    "BESTALL paint Saudi Arabia",
    "industrial coatings",
    "Saudi paint brands",
    "Univest Paints",
    "Riyadh coatings",
  ],
  alternates: {
    canonical: "https://univest.com.sa/en/our-brand/",
    languages: {
      en: "https://univest.com.sa/en/our-brand/",
      ar: "https://univest.com.sa/ar/our-brand/",
      "x-default": "https://univest.com.sa/en/our-brand/",
    },
  },
  openGraph: {
    title: "Our Brand",
    description:
      "Explore Univest’s trusted brands including DYRUP, STIK-TITE, BESTALL, and more. Offering industry-leading paint and coating solutions in Saudi Arabia.",
    url: "https://univest.com.sa/en/our-brand/",
    siteName: "Univest Paints",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Paints Brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Brand",
    description:
      "Univest is home to top brands like DYRUP, A.D, STIK-TITE, and BESTALL. Learn more about our commitment to quality and innovation.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
  },
};

export default function Page() {
  return <OurBrand />;
}