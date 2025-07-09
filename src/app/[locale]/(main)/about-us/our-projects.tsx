"use client";

import {
  PROJECT_1,
  PROJECT_2,
  PROJECT_3,
  PROJECT_4,
  PROJECT_5,
} from "@/lib/assests";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";

// Stagger container for parent
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Fade-in-up for each card
const fadeInUp = {
  hidden: { y: 30, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

const sources = [
  {
    src: PROJECT_1,
  },
  {
    src: PROJECT_2,
  },
  {
    src: PROJECT_3,
  },
  {
    src: PROJECT_4,
  },
  {
    src: PROJECT_5,
  },
];
export default function OurProjects() {
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["ourProjects"] = t.raw(
    "AboutUsPage.ourProjects",
  );
  const projects = sources.map((source, index) => ({
    title: data.data[index].title,
    ...source,
  }));
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <motion.h2
        className="mb-6 text-center text-3xl font-bold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {data.title}
      </motion.h2>

      {/* Parent container for staggering */}
      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map((project, idx) => (
          // Each card has fade-in-up animation
          <motion.div
            key={idx}
            variants={fadeInUp}
            className="relative overflow-hidden rounded-lg shadow-lg"
          >
            <Image
              src={project.src}
              alt={project.title}
              width={400}
              height={250}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute bottom-0 w-full bg-black/50 p-3">
              <p className="text-sm font-medium text-white">{project.title}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
