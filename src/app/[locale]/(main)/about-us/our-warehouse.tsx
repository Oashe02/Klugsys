"use client";

import { WAREHOUSE_1, WAREHOUSE_2, WAREHOUSE_3 } from "@/lib/assests";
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

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

// Bidirectional list item animation that works in both LTR and RTL contexts
const listItemVariant = {
  hidden: { opacity: 0, translateX: -20 },
  show: {
    opacity: 1,
    translateX: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function OurWarehouse() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const isContentInView = useInView(contentRef, { once: true, amount: 0.2 });
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["ourWarehouse"] = t.raw(
    "AboutUsPage.ourWarehouse",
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
          <h2 className="mb-2 text-5xl font-bold">{data.title}</h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-indigo-600"
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: 96 } : { width: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          />
        </motion.div>

        {/* Images Section */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            className="relative h-64 overflow-hidden rounded-xl shadow-lg md:h-80"
            initial="hidden"
            animate={isTitleInView ? "show" : "hidden"}
            variants={imageVariants}
            transition={{ delay: 0.1 }}
          >
            <Image
              src={WAREHOUSE_1 || "/placeholder.svg"}
              alt="Warehouse storage with stacked paint containers and forklift"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-lg font-medium text-white">
                {data.image[0].title}
              </h3>
            </div>
          </motion.div>

          <motion.div
            className="relative h-64 overflow-hidden rounded-xl shadow-lg md:h-80"
            initial="hidden"
            animate={isTitleInView ? "show" : "hidden"}
            variants={imageVariants}
            transition={{ delay: 0.2 }}
          >
            <Image
              src={WAREHOUSE_2 || "/placeholder.svg"}
              alt="Delivery trucks with company branding"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-lg font-medium text-white">
                {data.image[1].title}
              </h3>
            </div>
          </motion.div>

          <motion.div
            className="relative h-64 overflow-hidden rounded-xl shadow-lg md:h-80"
            initial="hidden"
            animate={isTitleInView ? "show" : "hidden"}
            variants={imageVariants}
            transition={{ delay: 0.3 }}
          >
            <Image
              src={WAREHOUSE_3 || "/placeholder.svg"}
              alt="Workers handling paint containers in warehouse"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-lg font-medium text-white">
                {data.image[2].title}
              </h3>
            </div>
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
            className="rounded-2xl border bg-card p-8 shadow-sm transition-shadow"
          >
            <div className="mb-6 flex items-center">
              <motion.div
                className="me-4 h-12 w-1 bg-purple-600"
                initial={{ height: 0 }}
                animate={isContentInView ? { height: 48 } : { height: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              />
              <h3 className="text-2xl font-bold">{data.data.card1.title}</h3>
            </div>

            <div className="space-y-4 border-s-2 ps-5">
              <motion.div
                className="relative"
                variants={listItemVariant}
                transition={{ delay: 0.2 }}
              >
                <div className="absolute -start-[27px] top-1.5 h-3 w-3 rounded-full bg-purple-600" />
                <p className="leading-relaxed text-muted-foreground">
                  {data.data.card1.data[0]}
                </p>
              </motion.div>

              <motion.div
                className="relative"
                variants={listItemVariant}
                transition={{ delay: 0.3 }}
              >
                <div className="absolute -start-[27px] top-1.5 h-3 w-3 rounded-full bg-purple-600" />
                <p className="leading-relaxed text-muted-foreground">
                  {data.data.card1.data[1]}
                </p>
              </motion.div>

              <motion.div
                className="relative"
                variants={listItemVariant}
                transition={{ delay: 0.4 }}
              >
                <div className="absolute -start-[27px] top-1.5 h-3 w-3 rounded-full bg-purple-600" />
                <p className="leading-relaxed text-muted-foreground">
                  {data.data.card1.data[2]}
                </p>
              </motion.div>

              <motion.div
                className="relative"
                variants={listItemVariant}
                transition={{ delay: 0.5 }}
              >
                <div className="absolute -start-[27px] top-1.5 h-3 w-3 rounded-full bg-purple-600" />
                <p className="leading-relaxed text-muted-foreground">
                  {data.data.card1.data[3]}
                </p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="rounded-2xl border bg-card p-8 shadow-sm transition-shadow"
          >
            <div className="mb-6 flex items-center">
              <motion.div
                className="me-4 h-12 w-1 bg-indigo-600"
                initial={{ height: 0 }}
                animate={isContentInView ? { height: 48 } : { height: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              />
              <h3 className="text-2xl font-bold">{data.data.card2.title}</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <motion.div
                className="rounded-xl border border-s-4 border-s-indigo-600 bg-background p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h4 className="mb-2 font-semibold">
                  {data.data.card2.data[0].title}
                </h4>
                <p className="text-muted-foreground">
                  {data.data.card2.data[0].description}
                </p>
              </motion.div>

              <motion.div
                className="rounded-xl border border-s-4 border-s-indigo-600 bg-background p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <h4 className="mb-2 font-semibold">
                  {data.data.card2.data[1].title}
                </h4>
                <p className="text-muted-foreground">
                  {data.data.card2.data[1].description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
