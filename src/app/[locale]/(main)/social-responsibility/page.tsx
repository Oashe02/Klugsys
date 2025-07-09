import React from 'react'
import SocialResponsibilty from './SocialResponsibilty'
// app/en/social-responsibility/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Responsibility ",
  description:
    "Learn how Univest contributes to social and environmental responsibility in Saudi Arabia through sustainable practices, community engagement, and ethical manufacturing.",
  keywords: [
    "Univest social responsibility",
    "CSR Saudi Arabia",
    "sustainable paints",
    "eco-friendly coatings",
    "corporate responsibility Saudi Arabia",
    "Univest environmental impact",
    "Univest community initiatives",
  ],
  alternates: {
    canonical: "https://univest.com.sa/en/social-responsibility/",
    languages: {
      en: "https://univest.com.sa/en/social-responsibility/",
      ar: "https://univest.com.sa/ar/social-responsibility/",
      "x-default": "https://univest.com.sa/en/social-responsibility/",
    },
  },
  openGraph: {
    title: "Social Responsibility ",
    description:
      "Univest is committed to sustainable practices, reducing environmental impact, and engaging in meaningful community projects across Saudi Arabia.",
    url: "https://univest.com.sa/en/social-responsibility/",
    siteName: "Univest Paints",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Social Responsibility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Responsibility ",
    description:
      "Discover Univest’s role in environmental sustainability, ethical manufacturing, and community-focused initiatives across Saudi Arabia.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
  },
};

const Page = () => {
  return (
    <SocialResponsibilty />
  )
}

export default Page