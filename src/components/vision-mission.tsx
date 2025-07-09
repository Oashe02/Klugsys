"use client";

import { Target, Palette } from "lucide-react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function VisionMission() {
  const t = useTranslations();
  const data: LangType["Homepage"]["VisionMission"] = t.raw(
    "Homepage.VisionMission",
  );

  return (
    <section className="w-full px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="grid gap-4 sm:gap-6 md:gap-8 lg:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column - Vision & Mission */}
          <div className="space-y-4 sm:gap-y-6 md:space-y-8">
            <Card
              Icon={Target}
              title={data.vision.title}
              content={data.vision.content}
            />
            <Card
              Icon={TargetIcon}
              title={data.mission.title}
              content={data.mission.content}
            />
          </div>

          {/* Right Column - Philosophy */}
          <motion.div
            className="group relative overflow-hidden rounded-[2px] border bg-card p-8 transition-all duration-500 ease-in-out hover:border-foreground"
            variants={cardVariants}
          >
            <div className="flex h-full flex-col">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-accent p-3">
                  <Palette />
                </div>
                <div className="space-y-2 sm:space-y-4 lg:space-y-6">
                  <h2 className="text-2xl font-bold tracking-tight">
                    {data.philosophy.title}
                  </h2>
                  <blockquote className="border-l-2 pl-4 text-lg italic text-muted-foreground">
                    &quot;{data.philosophy.quote}&quot;
                  </blockquote>
                  <p className="text-base text-muted-foreground">
                    {data.philosophy.content}
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface CardProps {
  Icon: any;
  title: string;
  content: string;
}

function Card({ Icon, title, content }: CardProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-[2px] border bg-card p-6 transition-all duration-500 ease-in-out hover:border-foreground"
      variants={cardVariants}
    >
      <div className="flex items-start gap-4">
        <div className="rounded-full bg-accent p-3">
          <Icon />
        </div>
        <div className="space-y-2 sm:space-y-4 lg:space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="text-base text-muted-foreground">{content}</p>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
}

const TargetIcon = () => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    id="target"
    className="size-7 dark:invert"
  >
    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
    <g
      id="SVGRepo_tracerCarrier"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></g>
    <g id="SVGRepo_iconCarrier">
      <path d="M22,12A10,10,0,1,1,12,2a1,1,0,0,1,0,2,8,8,0,1,0,8,8,1,1,0,0,1,2,0ZM12,9a1,1,0,0,0,0-2,5,5,0,1,0,5,5,1,1,0,0,0-2,0,3,3,0,1,1-3-3Zm-.71,3.71a1,1,0,0,0,1.42,0L16.41,9H19a1,1,0,0,0,.71-.29l2-2A1,1,0,0,0,22,5.84a1,1,0,0,0-.54-.73l-1.7-.86-.86-1.7A1,1,0,0,0,18.16,2a1,1,0,0,0-.87.28l-2,2A1,1,0,0,0,15,5V7.59l-3.71,3.7A1,1,0,0,0,11.29,12.71Z"></path>
    </g>
  </svg>
);
