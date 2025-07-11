"use client";
import type React from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Meteors } from "./meteor";
import Image from "next/image";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    image?: string;
    link?: string;
  }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid gap-6", className)}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="group relative block h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-2xl bg-slate-800/[0.8]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>

          {/* Card Content */}
          <div className="relative z-20 h-full w-full overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-900/40 p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-gray-600/70">
            {/* Add Meteors Effect */}
            <Meteors number={15} />

            {/* Image layer (shown on hover) */}
            {item.image && (
              <div
                className="absolute inset-0 z-10 transition-opacity duration-500 ease-in-out"
                style={{ opacity: hoveredIndex === idx ? 1 : 0 }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40"></div>
              </div>
            )}

            {/* Text content (hidden on hover) */}
            <div
              className="relative z-20 transition-opacity duration-500 ease-in-out"
              style={{ opacity: hoveredIndex === idx ? 0 : 1 }}
            >
              <h4 className="mb-4 text-lg font-medium tracking-wide text-white">
                {item.title}
              </h4>
              <p className="text-sm leading-relaxed tracking-wide text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative z-20 h-full w-full overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-900/40 p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-gray-600/70",
        className,
      )}
    >
      {/* Add Meteors Effect */}
      <Meteors number={15} />
      <div className="relative z-50">{children}</div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4
      className={cn(
        "mb-4 text-lg font-medium tracking-wide text-white",
        className,
      )}
    >
      {children}
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        "text-sm leading-relaxed tracking-wide text-gray-400 transition-colors duration-300 group-hover:text-gray-300",
        className,
      )}
    >
      {children}
    </p>
  );
};
