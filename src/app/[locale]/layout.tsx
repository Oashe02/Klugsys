// src/app/[locale]/layout.tsx
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/sonner";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { Poppins } from "next/font/google";
import { routing } from "@/i18n/routing";
import localFont from "next/font/local";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import Script from "next/script"; // added
import "@/app/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["600", "700", "900"],
});
const codecPro = localFont({
  src: "../fonts/codec-pro.regular.ttf",
  variable: "--font-codecPro-sans",
});
const bahjiSansArabic = localFont({
  src: "../fonts/bahij-the-sans-arabic-plain.ttf",
  variable: "--font-bahjiSansArabic-sans",
});

export const metadata: Metadata = {
  title: {
    template: "%s - Univest Paints Saudi Arabia",
    default: "Univest Paints | Premium Coatings & Adhesives Since 1976",
  },
  description:
    "Univest is a leading Saudi Arabian manufacturer of high-quality paints, coatings, wood finishes, and adhesives. Explore our trusted solutions for homes and industries, serving Saudi Arabia since 1976.",
  keywords: [
    "paints Saudi Arabia",
    "industrial coatings",
    "decorative paints",
    "epoxy flooring",
    "wood finishes",
    "adhesives manufacturer",
    "Univest Paints",
    "paint brands KSA",
    "paint manufacturer Riyadh",
    "premium coatings Saudi Arabia",
  ],
  openGraph: {
    title: "Univest Paints | Premium Coatings & Adhesives Since 1976",
    description:
      "Explore Univest’s full range of premium paints, decorative finishes, industrial coatings, and adhesives. Proudly made in Saudi Arabia since 1976.",
    url: "https://univest.com.sa/en",
    siteName: "Univest Paints",
    locale: "en_SA",
    type: "website",
    images: [
      {
        url: "https://univest.com.sa/assets/company/brand.jpeg",
        width: 1200,
        height: 630,
        alt: "Univest Paints - Brand Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Univest Paints | Premium Coatings & Adhesives Since 1976",
    description:
      "Discover our wide range of paints, coatings, and adhesives made in Saudi Arabia. Trusted since 1976.",
    images: ["https://univest.com.sa/assets/company/brand.jpeg"],
    site: "@univestsa",
  },
  metadataBase: new URL("https://univest.com.sa"),
  alternates: {
    canonical: "https://univest.com.sa/en",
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

        <link rel="alternate" href="https://univest.com.sa/en" hrefLang="en" />
        <link rel="alternate" href="https://univest.com.sa/ar" hrefLang="ar" />
        <link rel="alternate" href="https://univest.com.sa/en" hrefLang="x-default" />


        {/* Organization Schema */}
        <Script
          id="univest-org-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Univest Paints",
              url: "https://univest.com.sa/en",
              logo: "https://univest.com.sa/assets/company/brand.jpeg",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+966-920006192",
                contactType: "Customer Support",
                areaServed: "SA",
                availableLanguage: ["English", "Arabic"],
              },
              sameAs: [
                "https://www.instagram.com/univestsa",
                "https://x.com/univestsa",
                "https://www.linkedin.com/company/univestksa/",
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
          id="univest-website-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Univest Paints",
              url: "https://univest.com.sa/en",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://univest.com.sa/en/search?query={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* LocalBusiness Schema */}
        <Script
          id="univest-localbiz-ldjson"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Univest Paints",
              image: "https://univest.com.sa/assets/company/brand.jpeg",
              "@id": "https://univest.com.sa/en",
              url: "https://univest.com.sa/en",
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
                "https://www.instagram.com/univestsa",
                "https://x.com/univestsa",
                "https://www.linkedin.com/company/univestksa/",
              ],
            }),
          }}
        />
      </head>

      <body
        className={cn(
          "antialiased",
          poppins.variable,
          codecPro.variable,
          bahjiSansArabic.variable,
          locale == "en" ? "font-codecPro" : "font-bahjiSansArabic",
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
        <ScrollToTopButton />
        <Script
          id="microsoft-clarity-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "r0ynm3p7z6");`,
          }}
        />
      </body>
    </html>
  );
}
