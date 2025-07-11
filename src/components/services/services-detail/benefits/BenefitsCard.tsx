"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  TrendingUp,
  Zap,
  Shield,
  Target,
  Star,
  Award,
  Rocket,
} from "lucide-react";
import { Meteors } from "../../ui/meteor";

interface BenefitCardProps {
  benefit: string;
  index: number;
  size: "small" | "medium" | "large";
}

const benefitIcons = [
  CheckCircle,
  TrendingUp,
  Zap,
  Shield,
  Target,
  Star,
  Award,
  Rocket,
];

export function BenefitCard({ benefit, index, size }: BenefitCardProps) {
  const IconComponent = benefitIcons[index % benefitIcons.length];

  const sizeClasses = {
    small: "col-span-1 row-span-1 min-h-[200px]",
    medium: "col-span-1 md:col-span-2 row-span-1 min-h-[240px]",
    large: "col-span-1 md:col-span-2 lg:col-span-2 row-span-2 min-h-[320px]",
  };

  const iconSizes = {
    small: "w-12 h-12",
    medium: "w-16 h-16",
    large: "w-20 h-20",
  };

  const textSizes = {
    small: "text-base",
    medium: "text-lg",
    large: "text-xl md:text-2xl",
  };

  const gradients = [
    "from-blue-50 to-blue-100",
    "from-purple-50 to-purple-100",
    "from-green-50 to-green-100",
    "from-orange-50 to-orange-100",
    "from-pink-50 to-pink-100",
    "from-indigo-50 to-indigo-100",
    "from-teal-50 to-teal-100",
    "from-red-50 to-red-100",
  ];

  const iconColors = [
    "text-blue-600",
    "text-purple-600",
    "text-green-600",
    "text-orange-600",
    "text-pink-600",
    "text-indigo-600",
    "text-teal-600",
    "text-red-600",
  ];

  const bgColors = [
    "bg-blue-100/50",
    "bg-purple-100/50",
    "bg-green-100/50",
    "bg-orange-100/50",
    "bg-pink-100/50",
    "bg-indigo-100/50",
    "bg-teal-100/50",
    "bg-red-100/50",
  ];

  const gradient = gradients[index % gradients.length];
  const iconColor = iconColors[index % iconColors.length];
  const bgColor = bgColors[index % bgColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative ${sizeClasses[size]}`}
    >
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        className="relative h-full cursor-pointer overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl"
      >
        {/* Animated background gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
          initial={false}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute h-2 w-2 ${bgColor} rounded-full`}
              style={{
                left: `${15 + i * 25}%`,
                top: `${20 + i * 15}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 4 + i,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Decorative elements */}
        <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-gray-50 opacity-20 transition-opacity duration-300 group-hover:opacity-40" />
        <div className="absolute bottom-4 left-4 h-8 w-8 rounded-lg bg-gray-100 opacity-20 transition-opacity duration-300 group-hover:opacity-40" />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-center">
          {/* Icon */}
          <motion.div
            className={`relative ${iconSizes[size]} mb-6`}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <motion.div
              className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl`}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm">
              <IconComponent
                className={`h-1/2 w-1/2 ${iconColor} transition-transform duration-300 group-hover:scale-110`}
              />
            </div>
          </motion.div>

          {/* Benefit text */}
          <h3
            className={`${textSizes[size]} mb-4 font-bold leading-tight text-gray-900 transition-colors duration-300 group-hover:text-gray-800`}
          >
            {benefit}
          </h3>

          {/* Progress bar */}
          <motion.div
            className="h-2 overflow-hidden rounded-full bg-gray-200"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1, delay: index * 0.2 }}
          >
            <motion.div
              className={`h-full bg-gradient-to-r ${gradient.replace("from-", "from-").replace("to-", "to-").replace("-50", "-500").replace("-100", "-600")} rounded-full`}
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, delay: index * 0.2 }}
            />
          </motion.div>

          {/* Additional content for large cards */}
          {size === "large" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                <span>Proven Results</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Border effect */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent transition-colors duration-500 group-hover:border-gray-300" />

        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-100/0 to-gray-200/0 transition-all duration-500 group-hover:from-gray-100/20 group-hover:to-gray-200/20"
          whileHover={{
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
