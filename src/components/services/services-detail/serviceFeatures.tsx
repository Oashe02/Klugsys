"use client";

import { motion } from "framer-motion";
import { FeatureGrid } from "./features/features.grid";

interface ServiceFeaturesProps {
  features: Array<{
    title: string;
    description: string;
  }>;
}

export function ServiceFeatures({ features }: ServiceFeaturesProps) {
  return (
    <section className="bg-black px-4 py-20 sm:px-6 lg:px-8">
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
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1E92FF]/20 bg-[#1E92FF]/10 px-4 py-2"
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-[#1E92FF]" />
            <span className="text-sm font-medium text-[#1E92FF]">
              Features & Capabilities
            </span>
          </motion.div>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Key Features & Capabilities
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-400">
            Advanced features designed to deliver exceptional results and
            transform your business operations
          </p>
        </motion.div>

        <FeatureGrid features={features} />

        {/* Feature stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-gray-800/50 bg-gray-900/50 p-6 text-center">
            <motion.div
              className="mb-2 text-3xl font-bold text-[#1E92FF]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {features.length}+
            </motion.div>
            <p className="text-gray-400">Core Features</p>
          </div>
          <div className="rounded-2xl border border-gray-800/50 bg-gray-900/50 p-6 text-center">
            <motion.div
              className="mb-2 text-3xl font-bold text-[#C30EFF]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              100%
            </motion.div>
            <p className="text-gray-400">Customizable</p>
          </div>
          <div className="rounded-2xl border border-gray-800/50 bg-gray-900/50 p-6 text-center">
            <motion.div
              className="mb-2 text-3xl font-bold text-green-400"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              24/7
            </motion.div>
            <p className="text-gray-400">Support</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
