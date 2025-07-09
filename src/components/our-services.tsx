"use client";

import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Wrench,
  Settings,
  Warehouse,
  Headphones,
  GraduationCap,
  MessageSquareHeart,
} from "lucide-react";

const sources = [
  {
    icon: <Wrench className="size-7" />,
  },
  {
    icon: <Headphones className="size-7" />,
  },
  {
    icon: <GraduationCap className="size-7" />,
  },
  {
    icon: <MessageSquareHeart className="size-7" />,
  },
  {
    icon: <Warehouse className="size-7" />,
  },
  {
    icon: <Settings className="size-7" />,
  },
];

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}

export default function OurServices() {
  const t = useTranslations();
  const data: LangType["Homepage"]["OurServices"] = t.raw(
    "Homepage.OurServices",
  );
  const services: ServiceItem[] = sources.map((source, index) => ({
    title: data.data[index].title,
    description: data.data[index].description,
    index,
    icon: source.icon,
  }));
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceItem
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceItem(service: ServiceItem) {
  const ref = useRef(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: service.index * 0.1 }}
      className="group relative overflow-hidden rounded-[1px] border bg-card p-6 shadow transition-all duration-1000 hover:border-foreground/50"
    >
      <div className="absolute right-0 top-0 -mr-8 -mt-8 h-20 w-20 rounded-full bg-accent duration-1000 ease-in-out group-hover:scale-[15]" />

      <div className="relative space-y-4">
        <div className="w-min rounded-full border p-2">{service.icon}</div>

        <h2 className="text-xl font-semibold tracking-tight">
          {service.title}
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}
