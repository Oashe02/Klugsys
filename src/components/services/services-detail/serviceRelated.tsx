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
    <section className="bg-[#131313]">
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
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-700/40 bg-gradient-to-r from-[#23232b] to-[#23232b] px-4 py-2"
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            <span className="text-sm font-medium text-blue-200">
              Related Solutions
            </span>
          </motion.div>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Explore More{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-300">
            Discover additional services that complement your current needs and
            can help accelerate your digital transformation journey
          </p>
        </motion.div>
      </div>
      <HeroParallax products={heroProducts} />
    </section>
  );
}
