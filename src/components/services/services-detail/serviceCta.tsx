"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface ServiceCTAProps {
  serviceTitle: string;
}

export function ServiceCTA({ serviceTitle }: ServiceCTAProps) {
  return (
    <section className="px-4 py-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-[#1E92FF]/20 bg-gradient-to-r from-[#1E92FF]/10 to-[#C30EFF]/10 p-12 backdrop-blur-xl"
        >
          <motion.div
            className="mb-6 inline-flex items-center gap-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <Star className="h-8 w-8 text-[#1E92FF]" />
            <span className="text-lg font-semibold text-[#1E92FF]">
              Ready to Get Started?
            </span>
          </motion.div>
          <h3 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Let&apos;s Build Your {serviceTitle} Solution
          </h3>
          <p className="mb-8 text-xl leading-relaxed text-gray-300">
            Contact our experts today to discuss your specific requirements and
            get a customized solution that drives real results for your
            business.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-[#1E92FF] to-[#C30EFF] px-8 py-4 text-lg font-semibold text-white"
            >
              Schedule Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-[#1E92FF]/30 px-8 py-4 text-lg font-semibold text-[#1E92FF] transition-colors hover:bg-[#1E92FF]/10"
            >
              View Case Studies
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
