"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { HoverEffect } from "../services/ui/hover-effect";
import { Lens } from "../services/ui/lens-effect";

export default function IntroductionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Data for the cards
  const leftCardData = [
    {
      title: "Beyond Simple Tools",
      description:
        "Enterprises need more than isolated applications. They need intelligent systems that can reason, plan, and execute multi-step tasks autonomously, combined with robust platforms to power all digital operations.",
      image: "/assets/home/ai_intro_1.jpeg",
    },
  ];

  const rightTopCardData = [
    {
      title: "Complex & Immersive Integrations",
      description:
        "Enterprises need more than isolated applications. They need intelligent systems that can reason, plan, and execute multi-step tasks autonomously, combined with robust platforms to power all digital operations.",
      image: "/assets/home/ai_intro_2.jpeg",
    },
  ];

  const rightBottomCardData = [
    {
      title: " ROI-Driven Solutions",
      description:
        "The focus has shifted from technological novelty to financial impact. Every investment must demonstrate clear, quantifiable returns through enhanced productivity, reduced operational costs, and new revenue streams.",
      image: "/assets/home/ai-circuit-bg.png",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Removed floating particles animation */}
      <div className="bg-[#040711]">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Main Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="mb-8 bg-gradient-to-r from-[#ffffff] to-[#BB81D4] bg-clip-text text-4xl font-light leading-tight text-transparent md:text-5xl">
                  Why KLUGSYS?
                </h1>
              </motion.div>

              {/* Subheading and Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-light leading-relaxed text-gray-200 md:text-3xl">
                  The Future of Enterprise Technology
                  <br />
                  is Here.
                </h2>

                <p className="max-w-lg text-base leading-relaxed text-gray-400">
                  The market is rapidly evolving, demanding integrated,
                  intelligent, and immersive solutions. Businesses now require
                  technology partners who can deliver end-to-end innovation that
                  transcends boundaries to seamless digital experiences and
                  robust, scalable platforms. This is where the true potential
                  of technology lies, and it&apos;s where we specialize.
                </p>
              </motion.div>

              {/* Bottom Left Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-12"
              >
                <HoverEffect items={leftCardData} className="grid-cols-1" />
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Top Right Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <HoverEffect items={rightTopCardData} className="grid-cols-1" />
              </motion.div>

              {/* AI ROI Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="mt-8"
              >
                <HoverEffect items={rightBottomCardData} className="grid-cols-1 w-full" />
                {/* <AIROICard /> */}
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div
          className="pointer-events-none absolute right-0 top-0 flex h-full w-96 items-center justify-end"
          style={{ right: "-3rem" }}
        >
          <div className="relative h-full w-96">
            <Image
              src="/assets/home/half-image.png"
              alt="Half Gradient Png"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
