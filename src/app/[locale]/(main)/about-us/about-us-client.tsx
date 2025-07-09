"use client";
import CompanyProfileSection from "./company-profile";
import StatsSection from "@/components/stats-section";
import { ParallaxSection } from "./parallax-section";
import OurPartners from "@/components/our-partners";
import OurAlliance from "@/components/our-alliance";
import ContactComponent from "./about-us-contact";
import OurClients from "@/components/our-clients";
import QualityCertificates from "./certificates";
import ExecutiveMessage from "./ceo-message";
import ImageGallerySection from "./gallery";
import { useTranslations } from "next-intl";
import OurWarehouse from "./our-warehouse";
import { OurJourney } from "./our-journey";
import HeroSection from "./about-us-hero";
import OurProjects from "./our-projects";
import { LangType } from "@/types/lang";
import OurFactory from "./our-factory";
import {
  TEAM,
  BRAND,
  GODOWN,
  FACTORY,
  PRODUCTS,
  RESEARCH,
  EXPORTING,
  BRAND_HERO_2,
  SUSTAINIBILITY,
  INSIDE_COMPANY,
  QUALITY_CONTROL,
} from "@/lib/assests";

export default function AboutUsClient() {
  const t = useTranslations();
  const data: LangType["AboutUsPage"] = t.raw("AboutUsPage");

  const images = imagesSources.map((image, index) => ({
    src: image.src,
    alt: data.imageGallery.data[index].alt,
    description: data.imageGallery.data[index].description,
  }));

  const parallaxImages = parallaxImagesSources.map((image, index) => ({
    src: image.src,
    alt: data.parallaxImages[index].alt,
    text: data.parallaxImages[index].text,
  }));

  return (
    <section className="min-h-screen overflow-hidden bg-background text-foreground">
      <HeroSection backgroundSrc={BRAND_HERO_2} heroData={data.hero} />
      <CompanyProfileSection companyProfile={data.companyProfile} />
      <StatsSection />
      <OurJourney />
      <ExecutiveMessage />
      <ImageGallerySection title={data.imageGallery.title} images={images} />
      <ParallaxSection parallaxImages={parallaxImages} />
      <OurAlliance />
      <OurClients />
      <OurPartners />
      <QualityCertificates />
      <OurFactory />
      <OurWarehouse />
      <OurProjects />
      <ContactComponent contact={data.contact} />
    </section>
  );
}

const imagesSources = [
  {
    src: FACTORY,
  },
  {
    src: PRODUCTS,
  },
  {
    src: RESEARCH,
  },
  {
    src: TEAM,
  },
  {
    src: QUALITY_CONTROL,
  },
  {
    src: SUSTAINIBILITY,
  },
];

const parallaxImagesSources = [
  {
    src: BRAND,
  },
  {
    src: FACTORY,
  },
  {
    src: EXPORTING,
  },
  {
    src: INSIDE_COMPANY,
  },
  {
    src: GODOWN,
  },
];
