import Portfolio from "@/components/portfolio";

// app/en/portfolio/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio ",
  description:
    "Explore Univest’s portfolio of completed projects across Saudi Arabia. See how our paints and coatings bring color, durability, and beauty to every surface.",
  keywords: [
    "Univest portfolio",
    "paint projects Saudi Arabia",
    "Univest coatings projects",
    "decorative paint applications",
    "industrial paint projects",
    "Univest completed works",
    "coating solutions Riyadh",
  ],
  alternates: {
    canonical: "https://univest.com.sa/en/portfolio/",
    languages: {
      en: "https://univest.com.sa/en/portfolio/",
      ar: "https://univest.com.sa/ar/portfolio/",
      "x-default": "https://univest.com.sa/en/portfolio/",
    },
  },
  openGraph: {
    title: "Portfolio ",
    description:
      "Take a look at Univest's real-world applications of paints and coatings. From iconic buildings to industrial projects, our portfolio reflects trusted quality.",
    url: "https://univest.com.sa/en/portfolio/",
    siteName: "Univest Paints",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Portfolio Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio ",
    description:
      "Explore how Univest Paints transforms surfaces across Saudi Arabia. Discover our iconic paint projects in homes, buildings, and industries.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
  },
};


export default function PortfolioPage() {
  return (
    <section className="relative h-[calc(100vh_-_80px)] w-full overflow-hidden">
      <video
        className="absolute left-0 top-0 h-full w-full object-cover brightness-75"
        src="/assets/videos/moving-paint-2.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <Portfolio isOtherPage />
    </section>
  );
}
