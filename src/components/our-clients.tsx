"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

const Clients = [
  { href: "/assets/clients/afico.jpeg", title: "AFICO" },
  { href: "/assets/clients/almarai-aogo.wine.png", title: "Almarai" },
  { href: "/assets/clients/almutlak.png", title: "Almutlak Metal Industries" },
  { href: "/assets/clients/anfal-dalton.jpg", title: "Anfal Dalton" },
  { href: "/assets/clients/cmc-al-watania.png", title: "CMC Al Watania" },
  { href: "/assets/clients/el-khayyat.jpeg", title: "El Khayyat Holding" },
  { href: "/assets/clients/lamina.jpg", title: "Lamina" },
  {
    href: "/assets/clients/riyadh-cables-group.png",
    title: "Riyadh Cables Group",
  },
  { href: "/assets/clients/stc.png", title: "STC" },
  { href: "/assets/clients/unicoil.png", title: "Unicoil" },
  {
    href: "/assets/clients/united-transformers.jpg",
    title: "United Transformers Electric Company",
  },
  { href: "/assets/clients/wescosa.jpeg", title: "Wescosa" },
];

export default function OurClients() {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["ourClients"] = t.raw(
    "AboutUsPage.ourClients",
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
            {[...Clients, ...Clients].map((logo, index) => (
              <motion.div
                key={index}
                className="flex h-24 min-w-[200px] items-center justify-center overflow-hidden p-4"
              >
                <Image
                  src={logo.href}
                  alt={`alliance ${(index % Clients.length) + 1}`}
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
