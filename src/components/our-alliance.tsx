"use client";

import { useRef, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ALLIANCE_GL,
  ALLIANCE_ABB,
  ALLIANCE_SLC,
  ALLIANCE_INARA,
  ALLIANCE_ELEMAC,
  ALLIANCE_SIGNIFY,
  ALLIANCE_SUNCHEMICAL,
} from "@/lib/assests";

const partnerLogos = [
  ALLIANCE_ABB,
  ALLIANCE_ELEMAC,
  ALLIANCE_GL,
  ALLIANCE_INARA,
  ALLIANCE_SIGNIFY,
  ALLIANCE_SLC,
  ALLIANCE_SUNCHEMICAL,
];

export default function OurAlliance() {
  const t = useTranslations();
  const data: LangType["Homepage"]["OurAlliance"] = t.raw(
    "Homepage.OurAlliance",
  );
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (carousel.current) {
        setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl overflow-hidden px-4">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </motion.div>
        <motion.div
          ref={carousel}
          className="max-w-7xl cursor-grab overflow-hidden rounded-3xl border active:cursor-grabbing"
          whileTap={{ cursor: "grabbing" }}
          dir="ltr"
        >
          <motion.div
            className="flex gap-x-10"
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            initial={{ x: 0 }}
            animate={{ x: -width }}
            transition={{
              x: {
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <motion.div
                key={index}
                className="flex h-24 min-w-[200px] items-center justify-center px-4"
              >
                <Image
                  src={logo}
                  alt={`alliance ${(index % partnerLogos.length) + 1}`}
                  width={300}
                  height={300}
                  className="h-auto max-w-full object-contain transition-all"
                  style={{ maxHeight: "100px" }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
