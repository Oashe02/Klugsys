"use client";
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const ref = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end start"],
  });
  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = content.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0,
    );
    setActiveCard(closestBreakpointIndex);
  });

  return (
    <motion.div
      className="hide-scrollbar relative flex h-[30rem] w-full justify-center space-x-10 overflow-y-auto rounded-md bg-white p-10"
      ref={ref}
    >
      <div className="div relative flex items-start px-4">
        <div className="max-w-2xl">
          {content.map((item, index) => (
            <div
              key={item.title + index}
              className="my-20 w-[400px] text-start"
            >
              <motion.h2
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="bg-gradient-to-r from-[#B372CF] to-[#9B59B6] bg-clip-text text-start text-2xl font-bold text-transparent"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="mt-10 max-w-sm text-lg text-gray-600"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-40" />
        </div>
      </div>
      <div
        className={cn(
          "sticky top-10 hidden h-60 w-full max-w-lg overflow-hidden rounded-md bg-white shadow-lg lg:block",
          contentClassName,
        )}
      >
        {content[activeCard].content ?? null}
      </div>
    </motion.div>
  );
};

interface ServiceStickyScrollProps {
  service: {
    problemWeSolve: {
      title?: string;
      description?: string;
    };
    ourSolution: {
      title?: string;
      description?: string;
    };
  };
  IconComponent: React.ComponentType<{ className?: string }>;
}

export function ServiceStickyScroll({
  service,
  IconComponent,
}: ServiceStickyScrollProps) {
  const stickyContent = [
    {
      title: service.problemWeSolve.title ?? " ",
      description: service.problemWeSolve.description ?? " ",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 shadow-lg">
              <TrendingUp className="h-10 w-10 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-800">
              Challenge Identified
            </h3>
            <p className="text-sm text-gray-600">
              Understanding the problem is the first step
            </p>
          </div>
        </div>
      ),
    },
    {
      title: service.ourSolution.title ?? " ",
      description: service.ourSolution.description ?? " ",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
              <IconComponent className="h-10 w-10 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-800">
              Our Solution
            </h3>
            <p className="text-sm text-gray-600">
              Tailored approach for your success
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Key Benefits",
      description:
        "Transform your business with measurable results and competitive advantages.",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-800">
              Benefits Delivered
            </h3>
            <p className="text-sm text-gray-600">
              Measurable impact on your business
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-24">
      <div className="w-full px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="mb-8 bg-gradient-to-r from-[#B372CF] to-[#9B59B6] bg-clip-text text-5xl font-bold leading-tight text-transparent md:text-6xl lg:text-7xl">
            How We Solve Your Challenges
          </h2>
          <div className="mx-auto max-w-4xl">
            <p className="text-xl font-light leading-relaxed text-gray-600 md:text-2xl">
              Our comprehensive approach addresses your specific needs with
              proven methodologies and cutting-edge technology.
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#B372CF] to-[#9B59B6]"></div>
          </div>
        </motion.div>
        <StickyScroll content={stickyContent} />
      </div>
    </section>
  );
}
