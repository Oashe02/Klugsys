"use client";

import { FACTORY_1, FACTORY_2 } from "@/lib/assests";
import { LangType } from "@/types/lang";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeInUp = {
  hidden: { y: 60, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

export default function OurFactory() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const isContentInView = useInView(contentRef, { once: true, amount: 0.2 });
  const t = useTranslations();

  const data: LangType["AboutUsPage"]["ourFactory"] = t.raw(
    "AboutUsPage.ourFactory",
  );
  return (
    <div className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Title Section */}
        <motion.div
          ref={titleRef}
          className="mb-16 text-center"
          initial="hidden"
          animate={isTitleInView ? "show" : "hidden"}
          variants={fadeInUp}
        >
          <h2 className="mb-2 text-5xl font-bold tracking-tight">
            {data.title}
          </h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-primary"
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: 96 } : { width: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          />
        </motion.div>

        {/* Images Section */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div
            className="relative h-96 overflow-hidden rounded-xl shadow-lg"
            initial={{ x: -100, opacity: 0 }}
            animate={
              isTitleInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={FACTORY_1}
              alt="Factory exterior with modern architecture and palm trees"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <motion.div
              className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-6"
              initial={{ opacity: 0 }}
              animate={isTitleInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h3 className="text-xl font-medium text-white">
                {data.image[0].title}
              </h3>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative h-96 overflow-hidden rounded-xl shadow-lg"
            initial={{ x: 100, opacity: 0 }}
            animate={
              isTitleInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={FACTORY_2}
              alt="Industrial production line with green cylindrical tanks"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <motion.div
              className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-6"
              initial={{ opacity: 0 }}
              animate={isTitleInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h3 className="text-xl font-medium text-white">
                {data.image[1].title}
              </h3>
            </motion.div>
          </motion.div>
        </div>

        {/* Content Sections */}
        <motion.div
          ref={contentRef}
          variants={staggerContainer}
          initial="hidden"
          animate={isContentInView ? "show" : "hidden"}
          className="space-y-8 md:space-y-12"
        >
          <motion.div
            variants={fadeInUp}
            className="rounded-2xl bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center gap-4">
              <motion.div
                className="h-12 w-1 bg-amber-500"
                initial={{ height: 0 }}
                animate={isContentInView ? { height: 48 } : { height: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              />
              <h3 className="text-2xl font-bold">{data.data[0].title}</h3>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {data.data[0].description}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="rounded-2xl bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center gap-4">
              <motion.div
                className="h-12 w-1 bg-blue-500"
                initial={{ height: 0 }}
                animate={isContentInView ? { height: 48 } : { height: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              />
              <h3 className="text-2xl font-bold">{data.data[1].title}</h3>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {data.data[1].description}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="rounded-2xl bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center gap-4">
              <motion.div
                className="h-12 w-1 bg-green-500"
                initial={{ height: 0 }}
                animate={isContentInView ? { height: 48 } : { height: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              />
              <h3 className="text-2xl font-bold">{data.data[2].title}</h3>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {data.data[2].description}
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="border-t py-8 text-center">
            <p className="text-xl font-medium text-muted-foreground">
              {data.note}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
