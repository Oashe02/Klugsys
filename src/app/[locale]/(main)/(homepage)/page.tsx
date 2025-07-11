import OurComprehensiveApproach from "@/components/our-comprehensive-approach";
import ProductCatalogue from "@/components/product-catalogue";
import FloatingObjects from "@/components/floating-objects";
import NewsAndEvents from "@/components/news-and-events";
import ContactUsForm from "@/components/contact-us-form";
import VisionMission from "@/components/vision-mission";
import StatsSection from "@/components/stats-section";
import Testimonials from "@/components/testimonials";
import WhyChooseUs from "@/components/why-choose-us";
import WhatWeOffer from "@/components/what-we-offer";
import OurServices from "@/components/our-services";
import OurAlliance from "@/components/our-alliance";
import OurValues from "@/components/our-values";
import Portfolio from "@/components/portfolio";
import WhoWeAre from "@/components/who-we-are";
import Blogs from "@/components/blogs";
import Hero from "@/components/hero";
import HeroSection from "@/components/homepage/heroSection";
import IntroductionSection from "@/components/homepage/introduction";
import CoreCapabilitiesSection from "@/components/homepage/servicesCard";
import { AIVoiceAssistant } from "@/components/homepage/ai-voice-assistant";
import CaraouselService from "@/components/homepage/carousel-service";
import KlugsysDifference from "@/components/homepage/difference-section";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative">
      {/* <Hero /> */}
      <HeroSection />
      <IntroductionSection />
      <CoreCapabilitiesSection />
      <AIVoiceAssistant />
      <CaraouselService />
      <KlugsysDifference />

      <WhatWeOffer />
      <WhoWeAre />
      <StatsSection />
      <OurValues />
      <VisionMission />
      <OurServices />
      <Portfolio />
      <ProductCatalogue />
      <OurComprehensiveApproach />
      <WhyChooseUs />
      <NewsAndEvents />
      <Blogs take={6} />
      <OurAlliance />
      <Testimonials />
      <ContactUsForm />
      <FloatingObjects />
    </div>
  );
}
