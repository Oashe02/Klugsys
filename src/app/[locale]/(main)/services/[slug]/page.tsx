import ServiceDetailPageClient from "@/components/services/services-detail/service-detail-page-client";
import { servicesData } from "@/components/services/servicesData/services-data";

interface ServiceDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return <ServiceDetailPageClient params={params} />;
}

// Generate static params for all services
export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}
