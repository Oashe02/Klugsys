"use client";

import { motion } from "framer-motion";
import { BenefitGrid } from "./benefits/BenefitsGrid";
import { BenefitStats } from "./benefits/BenefitsStat";

interface ServiceBenefitsProps {
  benefits: string[];
}

export function ServiceBenefits({ benefits }: ServiceBenefitsProps) {
  return (
    <section className="bg-[#131313] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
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
              Business Benefits
            </span>
          </motion.div>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Key Benefits
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-300">
            Transform your business with measurable results and competitive
            advantages that drive real growth
          </p>
        </motion.div>

        <BenefitGrid benefits={benefits} />

        <BenefitStats benefitCount={benefits.length} />
      </div>
    </section>
  );
}
