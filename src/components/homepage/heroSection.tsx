"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import VideoWithGradient from "./video-with-gradient";
import { Lens } from "../services/ui/lens-effect";

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <div className="relative flex h-[90vh] items-center overflow-hidden">
      {/* Video background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <VideoWithGradient />
      </div>
      {/* Background gradients - Right side */}
      <div className="absolute -right-32 top-[80%] h-[400px] w-[400px] -translate-y-1/2 rotate-90 sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px] xl:h-[906px] xl:w-[906px]">
        <Image
          src="/assets/home/Ellipse 3.png"
          alt=""
          fill
          className="object-cover opacity-50"
          priority
        />
      </div>
      {/* Background gradients - Left side */}
      <div className="absolute -left-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px] xl:h-[906px] xl:w-[906px]">
        <Image
          src="/assets/services/Ellipse 2.png"
          alt=""
          fill
          className="object-cover opacity-60"
          priority
        />
      </div>
      {/* Diagonal accent line */}
      <div className="absolute left-0 top-0 h-48 w-px origin-top-left rotate-45 transform bg-gradient-to-b from-cyan-400 to-transparent sm:h-64 lg:h-96"></div>
      {/* Main content */}
      <motion.div
        ref={heroRef}
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-32 lg:pt-20"
      >
        <div className="grid items-center gap-8 lg:grid-cols-5 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-center lg:col-span-3 lg:space-y-8 lg:text-left"
          >
            <div className="space-y-3 sm:space-y-4 xl:w-[1100px]">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-7xl"
              >
                Autonomous AI Agents.
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full overflow-visible whitespace-nowrap bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:text-4xl lg:text-5xl xl:text-7xl"
              >
                Stronger Business Impact.
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mx-auto max-w-4xl text-base leading-relaxed text-gray-300 sm:text-2xl lg:mx-0"
            >
              We move beyond basic automation. We build secure, intelligent AI
              agents, robust full-stack applications, and immersive experiences
              that handle complex workflows, drive measurable ROI, and deliver a
              true competitive advantage.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start"
            >
              <motion.button whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-gray-100 sm:px-8 sm:text-base"
                >
                  Schedule a Founder&apos;s Call
                </Button>
              </motion.button>
              <motion.button whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-purple-500 bg-transparent px-6 py-3 text-sm font-medium text-purple-400 hover:bg-purple-500 hover:text-white sm:px-8 sm:text-base"
                >
                  Explore Our Services
                </Button>
              </motion.button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:col-span-2 lg:justify-end"
          >
            <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:top-[50px] lg:h-[500px] lg:w-[500px] xl:top-[100px] xl:h-[640px] xl:w-[640px]">
              <Image
                src="/assets/services/graphic.png"
                alt="3D geometric AI visualization"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
