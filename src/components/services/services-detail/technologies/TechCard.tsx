"use client";

import { motion } from "framer-motion";
import {
  Code,
  Database,
  Cloud,
  Cpu,
  Shield,
  Layers,
  Globe,
  Zap,
} from "lucide-react";
import { Meteors } from "../../ui/meteor";

interface TechCardProps {
  tech: string;
  index: number;
  size: "small" | "medium" | "large";
}

const getTechIcon = (tech: string) => {
  const techLower = tech.toLowerCase();
  if (techLower.includes("database") || techLower.includes("sql"))
    return Database;
  if (
    techLower.includes("cloud") ||
    techLower.includes("aws") ||
    techLower.includes("azure")
  )
    return Cloud;
  if (
    techLower.includes("machine") ||
    techLower.includes("ai") ||
    techLower.includes("learning")
  )
    return Cpu;
  if (techLower.includes("security") || techLower.includes("blockchain"))
    return Shield;
  if (
    techLower.includes("framework") ||
    techLower.includes("react") ||
    techLower.includes("node")
  )
    return Layers;
  if (techLower.includes("web") || techLower.includes("api")) return Globe;
  if (techLower.includes("python") || techLower.includes("javascript"))
    return Zap;
  return Code;
};

const getTechColors = (index: number) => {
  const colorSchemes = [
    {
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconColor: "text-blue-400",
      textColor: "text-blue-300",
      borderColor: "border-blue-500/30",
      bgColor: "bg-blue-500/10",
    },
    {
      gradient: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
      textColor: "text-purple-300",
      borderColor: "border-purple-500/30",
      bgColor: "bg-purple-500/10",
    },
    {
      gradient: "from-green-500/20 to-emerald-500/20",
      iconColor: "text-green-400",
      textColor: "text-green-300",
      borderColor: "border-green-500/30",
      bgColor: "bg-green-500/10",
    },
    {
      gradient: "from-orange-500/20 to-red-500/20",
      iconColor: "text-orange-400",
      textColor: "text-orange-300",
      borderColor: "border-orange-500/30",
      bgColor: "bg-orange-500/10",
    },
    {
      gradient: "from-indigo-500/20 to-blue-500/20",
      iconColor: "text-indigo-400",
      textColor: "text-indigo-300",
      borderColor: "border-indigo-500/30",
      bgColor: "bg-indigo-500/10",
    },
    {
      gradient: "from-teal-500/20 to-green-500/20",
      iconColor: "text-teal-400",
      textColor: "text-teal-300",
      borderColor: "border-teal-500/30",
      bgColor: "bg-teal-500/10",
    },
    {
      gradient: "from-rose-500/20 to-pink-500/20",
      iconColor: "text-rose-400",
      textColor: "text-rose-300",
      borderColor: "border-rose-500/30",
      bgColor: "bg-rose-500/10",
    },
    {
      gradient: "from-amber-500/20 to-yellow-500/20",
      iconColor: "text-amber-400",
      textColor: "text-amber-300",
      borderColor: "border-amber-500/30",
      bgColor: "bg-amber-500/10",
    },
  ];
  return colorSchemes[index % colorSchemes.length];
};

export function TechCard({ tech, index, size }: TechCardProps) {
  const IconComponent = getTechIcon(tech);
  const colors = getTechColors(index);

  const sizeClasses = {
    small: "col-span-1 row-span-1 min-h-[160px]",
    medium: "col-span-1 md:col-span-2 row-span-1 min-h-[180px]",
    large: "col-span-1 md:col-span-2 lg:col-span-2 row-span-2 min-h-[240px]",
  };

  const iconSizes = {
    small: "w-8 h-8",
    medium: "w-10 h-10",
    large: "w-12 h-12",
  };

  const textSizes = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className={`group relative ${sizeClasses[size]}`}
    >
      <motion.div
        whileHover={{
          scale: 1.05,
          y: -8,
        }}
        whileTap={{ scale: 0.95 }}
        className={`relative h-full cursor-pointer overflow-hidden rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/90 to-gray-800/50 p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-gray-600/70`}
      >
        <Meteors number={10} />
        {/* Animated background gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
          initial={false}
        />

        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-20">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `linear-gradient(45deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%), linear-gradient(-45deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%)`,
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute h-2 w-2 ${colors.bgColor} rounded-full`}
              style={{
                left: `${20 + i * 30}%`,
                top: `${15 + i * 20}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Glowing orb */}
        <motion.div
          className="absolute right-4 top-4 h-6 w-6 rounded-full bg-white/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          {/* Icon */}
          <motion.div
            className="mb-4"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className={`${iconSizes[size]} ${colors.bgColor} flex items-center justify-center rounded-xl border p-2 ${colors.borderColor}`}
            >
              <IconComponent
                className={`h-full w-full ${colors.iconColor} transition-transform duration-300 group-hover:scale-110`}
              />
            </div>
          </motion.div>

          {/* Technology name */}
          <h3
            className={`${textSizes[size]} font-bold text-white group-hover:${colors.textColor} mb-2 transition-colors duration-300`}
          >
            {tech}
          </h3>

          {/* Skill level for medium and large cards */}
          {size !== "small" && (
            <motion.div
              className="mb-3 flex gap-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`h-2 w-2 rounded-full ${i < 4 ? colors.bgColor : "bg-gray-600"}`}
                  animate={{
                    scale: i < 4 ? [1, 1.2, 1] : 1,
                  }}
                  transition={{
                    delay: i * 0.1,
                    duration: 1.5,
                    repeat: i < 4 ? Number.POSITIVE_INFINITY : 0,
                  }}
                />
              ))}
            </motion.div>
          )}

          {/* Experience badge for large cards */}
          {size === "large" && (
            <motion.div
              className={`px-3 py-1 ${colors.bgColor} rounded-full border ${colors.borderColor}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <span className={`text-xs ${colors.textColor} font-medium`}>
                Expert Level
              </span>
            </motion.div>
          )}

          {/* Additional info for large cards */}
          {size === "large" && (
            <motion.div
              className="mt-4 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <div className="h-1 w-1 animate-pulse rounded-full bg-green-400" />
                <span>Production Ready</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Glow effect */}
        <motion.div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.gradient} opacity-0 transition-all duration-500 group-hover:opacity-30`}
          whileHover={{
            boxShadow: `0 0 40px ${
              colors.iconColor.includes("blue")
                ? "rgba(59, 130, 246, 0.3)"
                : colors.iconColor.includes("purple")
                  ? "rgba(147, 51, 234, 0.3)"
                  : colors.iconColor.includes("green")
                    ? "rgba(34, 197, 94, 0.3)"
                    : colors.iconColor.includes("orange")
                      ? "rgba(249, 115, 22, 0.3)"
                      : "rgba(99, 102, 241, 0.3)"
            }`,
          }}
        />

        {/* Border highlight */}
        <div
          className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:${colors.borderColor} transition-colors duration-500`}
        />
      </motion.div>
    </motion.div>
  );
}
