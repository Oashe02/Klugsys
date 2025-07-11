"use client";

import {
  Brain,
  Shield,
  MessageSquare,
  Target,
  Code,
  Blocks,
  HeadsetIcon as VrHeadset,
  Rocket,
} from "lucide-react";
import {
  getRelatedServices,
  getServiceBySlug,
} from "../servicesData/services-data";
import { ServiceNotFound } from "./serviceNotFound";
import { ServiceHero } from "./serviceHero";
import { ServiceFeatures } from "./serviceFeatures";
import { ServiceBenefits } from "./serviceBenefits";
import { ServiceTechnologies } from "./serviceTechnologies";
import { ServiceRelated } from "./serviceRelated";
import { ServiceCTA } from "./serviceCta";
import ServiceSolution from "./service-solution";
import ServiceCarousel from "./serviceCarousel";

const iconMap = {
  Brain,
  Shield,
  MessageSquare,
  Target,
  Code,
  Blocks,
  VrHeadset,
  Rocket,
};

interface ServiceDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ServiceDetailPageClient({
  params,
}: ServiceDetailPageProps) {
  const service = getServiceBySlug(params.slug);
  const relatedServices = getRelatedServices(params.slug);

  if (!service) {
    return <ServiceNotFound />;
  }

  const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Brain;

  return (
    <div className="min-h-screen overflow-hidden bg-[#040711] text-white">
      <ServiceHero
        title={service.title}
        shortDescription={service.shortDescription}
        headline={service.headline}
      />

      <ServiceSolution />

      <ServiceBenefits benefits={service.keyBenefits} />
      <ServiceCarousel />
      <ServiceRelated relatedServices={relatedServices} />
      {/* <ServiceFeatures features={service.features} />


      <ServiceTechnologies technologies={service.technologies} />


      <ServiceCTA serviceTitle={service.title} /> */}
    </div>
  );
}
