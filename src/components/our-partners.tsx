"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { LangType } from "@/types/lang";
import { useTranslations } from "next-intl";

const partners = [
  { href: "/assets/partners/afico.jpg", title: "AFICO" },
  { href: "/assets/partners/alfanar.jpg", title: "Alfanar" },
  { href: "/assets/partners/almarai.jpg", title: "Almarai" },
  { href: "/assets/partners/almutlak.jpg", title: "Almutlak Metal Industries" },
  { href: "/assets/partners/anfal.jpg", title: "Anfal Dalton" },
  { href: "/assets/partners/masdar.jpg", title: "Masdar" },
  { href: "/assets/partners/nfc.jpg", title: "National Carton Factory" },
  { href: "/assets/partners/riyadh.jpg", title: "Riyadh Cables Group" },
  { href: "/assets/partners/stc.jpg", title: "STC" },
  { href: "/assets/partners/unicoil.png", title: "Unicoil" },
  {
    href: "/assets/partners/utec.jpg",
    title: "United Transformers Electric Company",
  },
  { href: "/assets/partners/wescosa.jpg", title: "Wescosa" },
];

export default function OurPartners() {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  const data: LangType["AboutUsPage"]["ourPartners"] = t.raw(
    "AboutUsPage.ourPartners",
  );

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
                duration: 60,
                ease: "linear",
              },
            }}
          >
            {[...partners, ...partners].map((logo, index) => (
              <motion.div
                key={index}
                className="flex h-24 min-w-[200px] items-center justify-center px-4"
              >
                <Image
                  src={logo.href}
                  alt={`alliance ${(index % partners.length) + 1}`}
                  width={300}
                  height={300}
                  className="h-auto max-w-full object-contain transition-all"
                  style={{ maxHeight: "70px" }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
