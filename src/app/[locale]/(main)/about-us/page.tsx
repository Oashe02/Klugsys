import AboutUsClient from "./about-us-client";
// app/en/about-us/page.tsx

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us ",
  description:
    "Learn about Univest's legacy in Saudi Arabia since 1976. Discover how we lead in manufacturing premium paints, coatings, adhesives, and wood finishes.",
  keywords: [
    "Univest Paints",
    "about Univest",
    "paint manufacturer Saudi Arabia",
    "industrial coatings",
    "decorative paints",
    "epoxy",
    "wood finishes",
    "adhesives",
  ],
  alternates: {
    canonical: "https://univest.com.sa/en/about-us/",
    languages: {
      en: "https://univest.com.sa/en/about-us/",
      ar: "https://univest.com.sa/ar/about-us/",
      "x-default": "https://univest.com.sa/en/about-us/",
    },
  },
  openGraph: {
    title: "About Us ",
    description:
      "Univest has been a trusted name in the Saudi paints and coatings industry since 1976. Learn more about our history, values, and vision.",
    url: "https://univest.com.sa/en/about-us/",
    siteName: "Univest Paints",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Paints",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us ",
    description:
      "Explore Univest's journey as a pioneer in the Saudi paint industry. Get to know our mission, growth, and people.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
  },
};

export default function AboutUsPage() {
  return <AboutUsClient />;
}
