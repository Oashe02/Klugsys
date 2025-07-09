"use client";

import { delay, motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";

const sources = [
  { endNumber: 48, suffix: "+", delay: 0 },
  { endNumber: 4, suffix: "+", delay: 0.4 },
  { endNumber: 100, suffix: "+", delay: 0.2 },
  { endNumber: 22, suffix: "+", delay: 0.6 },
  { endNumber: 98, suffix: "%", delay: 0.8 },
];
interface Stat {
  endNumber: number;
  suffix?: string;
  text: string;
  delay: number;
}
export default function StatsSection() {
  const t = useTranslations();
  const data: LangType["Homepage"]["StatsSection"] = t.raw(
    "Homepage.StatsSection",
  );

  const stats: Stat[] = sources.map((source, index) => ({
    text: data[index].title,
    endNumber: source.endNumber,
    suffix: source.suffix,
    delay: source.delay,
  }));
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <span
              key={index}
              className={cn(index == 2 ? "col-span-2 lg:col-span-1" : "")}
            >
              <StatItem
                endNumber={stat.endNumber}
                suffix={stat.suffix}
                text={stat.text}
                delay={stat.delay}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

interface StatItemProps {
  endNumber: number;
  suffix?: string;
  text: string;
  delay: number;
}

function StatItem({ endNumber, suffix = "", text, delay }: StatItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000; // 2 seconds
      const steps = 100;
      const stepTime = duration / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += endNumber / steps;
        if (current > endNumber) {
          setCount(endNumber);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, endNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 2, delay }}
      className="flex h-full flex-col items-center justify-center rounded border border-transparent bg-card py-5 text-accent-foreground shadow backdrop-blur-sm transition-all duration-300 hover:border-foreground/30 hover:bg-opacity-20 sm:py-7 md:py-8"
      dir="ltr"
    >
      <motion.span
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : { scale: 0.5 }}
        transition={{ type: "spring", stiffness: 100, delay: delay + 0.2 }}
        className="mb-2 text-3xl font-bold tabular-nums sm:text-3xl md:text-5xl"
      >
        {count}
        {suffix}
      </motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3, delay: delay + 0.4 }}
        className="text-center text-sm sm:text-base md:text-lg"
      >
        {text}
      </motion.span>
    </motion.div>
  );
}
