"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

interface ServiceHeroProps {
  title: string;
  headline: string;
  shortDescription: string;
}

export function ServiceHero({
  title,
  headline,
  shortDescription,
}: ServiceHeroProps) {
  return (
    <div className="relative flex min-h-[55rem] w-full flex-col items-center justify-center px-2 py-8 dark:bg-[#131313]">
      {/* Grid background */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-[#131313]"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.h1
          className="mb-10 mt-8 text-center text-3xl font-bold text-white drop-shadow-lg sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1.08, y: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        >
          {title}
        </motion.h1>
        <motion.div
          className="mb-20 flex w-full justify-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex h-[400px] w-[400px] items-center justify-center sm:p-6 md:p-8">
            <Image
              src="/assets/services/robot-hand.png"
              alt="Robot Hand"
              fill
              className="h-auto w-[220px] object-contain sm:w-[320px] md:w-[400px]"
              priority
            />
          </div>
        </motion.div>
        {/* Content block matching image width */}
        <motion.div
          className="mt-20 flex w-full flex-col items-center justify-center pt-10"
          style={{ maxWidth: 800 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="mb-2 text-center text-lg font-bold text-white sm:text-xl">
            {headline}
          </h2>
          <p className="mb-6 text-center text-gray-200">{shortDescription}</p>
          <motion.button
            className="rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 font-semibold text-white shadow-md transition hover:from-purple-600 hover:to-blue-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            whileHover={{ y: -4, scale: 1.04 }}
          >
            Talk to an AI Expert
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
