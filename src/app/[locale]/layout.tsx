// src/app/[locale]/layout.tsx
// import ScrollToTopButton from "@/components/ScrollToTopButton";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/sonner";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { Poppins, Red_Hat_Display } from "next/font/google";
import { routing } from "@/i18n/routing";
import localFont from "next/font/local";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import Script from "next/script"; // added
import "@/app/globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-redHatDisplay",
  weight: ["400", "600", "700", "900"], // add 400 for normal weight
});
// const codecPro = localFont({
//   src: "../fonts/codec-pro.regular.ttf",
//   variable: "--font-codecPro-sans",
// });
const bahjiSansArabic = localFont({
  src: "../fonts/bahij-the-sans-arabic-plain.ttf",
  variable: "--font-bahjiSansArabic-sans",
});

export const metadata: Metadata = {
  title: {
    template: "%s - Klugsys",
    default: "Klugsys | Premium Coatings & Adhesives Since 1976",
  },
  description:
    "Klugsys is a leading manufacturer of high-quality paints, coatings, wood finishes, and adhesives. Explore our trusted solutions for homes and industries, serving since 1976.",
  keywords: [
    "paints",
    "industrial coatings",
    "decorative paints",
    "epoxy flooring",
    "wood finishes",
    "adhesives manufacturer",
    "Klugsys",
    "paint brands",
    "paint manufacturer",
    "premium coatings",
  ],
  openGraph: {
    title: "Klugsys | Premium Coatings & Adhesives Since 1976",
    description:
      "Explore Klugsys’s full range of premium paints, decorative finishes, industrial coatings, and adhesives. Proudly made since 1976.",
    url: "https://klugsys.com/en",
    siteName: "Klugsys",
    locale: "en",
    type: "website",
    images: [
      {
        url: "https://klugsys.com/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Klugsys - Brand Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Klugsys | Premium Coatings & Adhesives Since 1976",
    description:
      "Discover our wide range of paints, coatings, and adhesives. Trusted since 1976.",
    images: ["https://klugsys.com/assets/company/brand.jpeg"],
    site: "@klugsys",
  },
  metadataBase: new URL("https://klugsys.com"),
  alternates: {
    canonical: "https://klugsys.com/en",
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: (typeof routing.locales)[number] };
}) {
  const { locale } = params;
  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" href="https://klugsys.com/en" hrefLang="en" />
        <link rel="alternate" href="https://klugsys.com/ar" hrefLang="ar" />
        <link
          rel="alternate"
          href="https://klugsys.com/en"
          hrefLang="x-default"
        />

        {/* Organization Schema */}
        <Script
          id="klugsys-org-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Klugsys",
              url: "https://klugsys.com/en",
              logo: "https://klugsys.com/assets/company/brand.jpeg",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+966-920006192",
                contactType: "Customer Support",
                areaServed: "SA",
                availableLanguage: ["English", "Arabic"],
              },
              sameAs: [
                "https://www.instagram.com/klugsys",
                "https://x.com/klugsys",
                "https://www.linkedin.com/company/klugsys/",
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "NEW INDUSTRIAL AREA, PHASE 3, STREET 252",
                addressLocality: "Riyadh",
                postalCode: "11472",
                addressCountry: "SA",
              },
            }),
          }}
        />

        {/* WebSite Schema */}
        <Script
          id="klugsys-website-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Klugsys",
              url: "https://klugsys.com/en",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://klugsys.com/en/search?query={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* LocalBusiness Schema */}
        <Script
          id="klugsys-localbiz-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Klugsys",
              image: "https://klugsys.com/assets/company/brand.jpeg",
              "@id": "https://klugsys.com/en",
              url: "https://klugsys.com/en",
              telephone: "+966-920006192",
              address: {
                "@type": "PostalAddress",
                streetAddress: "NEW INDUSTRIAL AREA, PHASE 3, STREET 252",
                addressLocality: "Riyadh",
                postalCode: "11472",
                addressCountry: "SA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 24.527809,
                longitude: 46.909843,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "08:00",
                closes: "17:00",
              },
              sameAs: [
                "https://www.instagram.com/klugsys",
                "https://x.com/klugsys",
                "https://www.linkedin.com/company/klugsys/",
              ],
            }),
          }}
        />
      </head>

      <body
        className={cn(
          "antialiased",
          redHatDisplay.variable,
          bahjiSansArabic.variable,
          locale == "en" ? "font-redHatDisplay" : "font-bahjiSansArabic",
        )}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            enableSystem
            disableTransitionOnChange
            defaultTheme="system"
            attribute="class"
          >
            {children}
            <Toaster richColors />
          </ThemeProvider>
        </NextIntlClientProvider>
        {/* <ScrollToTopButton /> */}
      </body>
    </html>
  );
}
