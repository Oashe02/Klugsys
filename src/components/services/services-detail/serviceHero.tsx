"use client";

import type React from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Clock, Zap } from "lucide-react";
import { Lens } from "../ui/lens-effect";

interface ServiceHeroProps {
  service: {
    title: string;
    shortDescription: string;
    category: string;
    gradient: string;
    image: string;
    estimatedTimeline: string;
    complexity: string;
  };
  IconComponent: React.ComponentType<{ className?: string }>;
}

export function ServiceHero({ service, IconComponent }: ServiceHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <motion.section
      ref={heroRef}
      className="relative flex min-h-screen items-center px-4 py-32 sm:px-6 lg:px-8"
      style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-3"
            >
              <div
                className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}
              >
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <Badge
                variant="outline"
                className="border-[#1E92FF]/30 bg-[#1E92FF]/10 text-[#1E92FF]"
              >
                {service.category}
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6 text-4xl font-bold leading-tight md:text-6xl"
            >
              {service.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8 text-xl leading-relaxed text-gray-300"
            >
              {service.shortDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-8 flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2 rounded-full bg-gray-800/50 px-4 py-2">
                <Clock className="h-4 w-4 text-[#1E92FF]" />
                <span className="text-sm">{service.estimatedTimeline}</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-gray-800/50 px-4 py-2">
                <Zap className="h-4 w-4 text-[#C30EFF]" />
                <span className="text-sm">{service.complexity} Complexity</span>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl border-2 border-pink-600 px-8 py-4 text-lg font-semibold text-white transition-shadow duration-300 hover:shadow-lg hover:shadow-[#1E92FF]/25"
            >
              Get Started Today
            </motion.button>
          </motion.div>

          <Lens
            zoomFactor={2}
            lensSize={180}
            hovering={isHovering}
            setHovering={setIsHovering}
          >
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <motion.img
                src={service.image}
                alt={service.title}
                className="h-96 w-full rounded-2xl object-cover shadow-2xl"
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#040711]/50 to-transparent" />
            </motion.div>
          </Lens>
        </div>
      </div>

      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#1E92FF]/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#C30EFF]/10 blur-3xl" />
      </div>
    </motion.section>
  );
}
