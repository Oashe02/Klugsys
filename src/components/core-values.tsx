"use client";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import { useRef } from "react";

const sources = [
  {
    letter: "U",
    color: "bg-red-500",
  },
  {
    letter: "N",
    color: "bg-lime-500",
  },
  {
    letter: "I",
    color: "bg-green-500",
  },
  {
    letter: "V",
    color: "bg-blue-500",
  },
  {
    letter: "E",
    color: "bg-black",
  },
  {
    letter: "S",
    color: "bg-purple-500",
  },
  {
    letter: "T",
    color: "bg-orange-500",
  },
];

export default function CoreValues({ className }: { className: string }) {
  const ref = useRef(null);
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["coreValues"] = t.raw(
    "AboutUsPage.coreValues",
  );
  const coreValues = sources.map((source, index) => ({
    title: data[index].title,
    description: data[index].description,
    ...source,
  }));

  const isInView = useInView(ref, { once: false });

  return (
    <div
      ref={ref}
      className={cn("mx-auto grid h-full w-full max-w-4xl gap-3", className)}
    >
      {coreValues.map((value, index) => (
        <motion.div
          key={value.letter}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: index * 0.1 }}
          className="group flex w-full items-stretch overflow-hidden rounded border shadow-md sm:rounded-md"
        >
          <div
            className={`flex w-20 items-center justify-center ${value.color}`}
          >
            <span className="text-2xl font-bold text-white">
              {value.letter}
            </span>
          </div>
          <div className="flex-1 space-y-0.5 bg-card p-3">
            <h3 className="text-base font-semibold">{value.title}</h3>
            <p className="text-sm text-muted-foreground">{value.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
