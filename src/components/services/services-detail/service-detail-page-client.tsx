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
import { ServiceStickyScroll } from "./serviceStickyScroll";
import { ServiceFeatures } from "./serviceFeatures";
import { ServiceBenefits } from "./serviceBenefits";
import { ServiceTechnologies } from "./serviceTechnologies";
import { ServiceRelated } from "./serviceRelated";
import { ServiceCTA } from "./serviceCta";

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
      <ServiceHero service={service} IconComponent={IconComponent} />

      <ServiceStickyScroll service={service} IconComponent={IconComponent} />

      <ServiceFeatures features={service.features} />

      <ServiceBenefits benefits={service.keyBenefits} />

      <ServiceTechnologies technologies={service.technologies} />

      <ServiceRelated relatedServices={relatedServices} />

      <ServiceCTA serviceTitle={service.title} />
    </div>
  );
}
