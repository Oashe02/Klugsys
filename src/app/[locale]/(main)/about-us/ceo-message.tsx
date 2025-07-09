"use client";

import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { CEO } from "@/lib/assests";
import Image from "next/image";

export default function ExecutiveMessage() {
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["executiveMessage"] = t.raw(
    "AboutUsPage.executiveMessage",
  );

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
      {/* Background gradient */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-50" />

      <div className="relative z-10 grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl">
            {/* <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" /> */}
            <Image
              src={CEO}
              alt="Ahmed Amin Kasem"
              width={1000}
              height={1000}
              className="max-w-96 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-center font-medium text-white">{data.name}</p>
              <p className="text-center text-xs text-white/80">CEO</p>
            </div>
          </div>
        </motion.div>

        {/* Content column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col space-y-6"
        >
          <div>
            <h2 className="mb-2 text-3xl font-bold text-foreground">
              {data.name}
            </h2>
            <div className="mb-4 h-1 w-16 rounded-full bg-primary" />
            <p className="font-medium italic text-muted-foreground">
              {data.welcome}
            </p>
          </div>

          <div className="space-y-4 text-muted-foreground lg:text-justify">
            {data.message.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
