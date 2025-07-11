"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Meteors } from "../../ui/meteor";

interface FeatureCardProps {
  feature: {
    title: string;
    description: string;
  };
  index: number;
  size: "small" | "medium" | "large";
}

export function FeatureCard({ feature, index, size }: FeatureCardProps) {
  const sizeClasses = {
    small: "col-span-1 row-span-1 min-h-[280px]",
    medium: "col-span-1 md:col-span-2 row-span-1 min-h-[320px]",
    large: "col-span-1 md:col-span-2 lg:col-span-3 row-span-2 min-h-[400px]",
  };

  const textSizes = {
    small: { title: "text-lg", description: "text-sm" },
    medium: { title: "text-xl", description: "text-base" },
    large: { title: "text-2xl md:text-3xl", description: "text-lg" },
  };

  const iconSizes = {
    small: "w-12 h-12",
    medium: "w-16 h-16",
    large: "w-20 h-20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative ${sizeClasses[size]}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-gray-800/50 bg-black backdrop-blur-sm">
        {/* Animated background gradient */}
        <Meteors number={15} />
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#1E92FF]/10 to-[#C30EFF]/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          initial={false}
        />

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute right-4 top-4 h-20 w-20 rounded-full border border-[#1E92FF]/20"
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute bottom-6 left-6 h-12 w-12 rounded-lg bg-[#C30EFF]/10"
            animate={{ rotate: -360 }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5 transition-opacity duration-500 group-hover:opacity-10">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `linear-gradient(rgba(30, 146, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 146, 255, 0.1) 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-8">
          <div>
            {/* Feature icon */}
            <motion.div
              className={`${iconSizes[size]} mb-6 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E92FF]/20 to-[#C30EFF]/20 transition-transform duration-300 group-hover:scale-110`}
              whileHover={{ rotate: 10 }}
            >
              <Sparkles className="h-1/2 w-1/2 text-[#1E92FF] transition-colors duration-300 group-hover:text-white" />
            </motion.div>

            {/* Title */}
            <h3
              className={`${textSizes[size].title} mb-4 font-bold leading-tight text-white transition-colors duration-300 group-hover:text-[#1E92FF]`}
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className={`${textSizes[size].description} leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300`}
            >
              {feature.description}
            </p>
          </div>

          {/* CTA */}
          {/* <motion.div
            className="mt-6 flex items-center gap-2 text-[#1E92FF] opacity-0 transition-all duration-300 group-hover:opacity-100"
            initial={{ x: -20 }}
            whileHover={{ x: 0 }}
          >
            <span className="text-sm font-medium">Explore Feature</span>
            <ArrowRight className="h-4 w-4" />
          </motion.div> */}
        </div>

        {/* Animated border */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent transition-colors duration-500 group-hover:border-[#1E92FF]/30" />

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#1E92FF]/0 to-[#C30EFF]/0 transition-all duration-500 group-hover:from-[#1E92FF]/5 group-hover:to-[#C30EFF]/5"
          whileHover={{
            boxShadow: "0 0 40px rgba(30, 146, 255, 0.2)",
          }}
        />
      </div>
    </motion.div>
  );
}
