"use client";

import { motion } from "framer-motion";
import { HeroParallax } from "../ui/hero-parallax";

interface ServiceRelatedProps {
  relatedServices: Array<{
    title: string;
    slug: string;
    image: string;
    shortDescription: string;
  }>;
}

export function ServiceRelated({ relatedServices }: ServiceRelatedProps) {
  if (relatedServices.length === 0) return null;

  // Ensure we have enough services for the parallax effect
  const extendedServices = [...relatedServices];
  while (extendedServices.length < 15) {
    extendedServices.push(
      ...relatedServices.slice(
        0,
        Math.min(relatedServices.length, 15 - extendedServices.length),
      ),
    );
  }

  const heroProducts = extendedServices.slice(0, 15).map((relatedService) => ({
    title: relatedService.title,
    link: `/services/${relatedService.slug}`,
    thumbnail: relatedService.image,
    desc: relatedService.shortDescription,
  }));

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2"
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            <span className="text-sm font-medium text-blue-700">
              Related Solutions
            </span>
          </motion.div>

          <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
            Explore More{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Discover additional services that complement your current needs and
            can help accelerate your digital transformation journey
          </p>
        </motion.div>
      </div>

      <HeroParallax products={heroProducts} />
    </section>
  );
}
