"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Head from "next/head";

export default function Adhesives() {
  const t = useTranslations();
  const pageData: LangType["PortfolioPage"]["industrialCoating"]["Adhesives"] =
    t.raw("PortfolioPage.industrialCoating.Adhesives");
  const [bgImage, setBgImage] = useState<string>(pageData.images[0].url);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <>
      <Head>
        <title>{pageData.title}</title>
        <meta name="description" content={pageData.description.slice(150)} />
      </Head>
      <section className="relative min-h-screen w-full overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div
          className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-4 py-12 lg:flex-row lg:items-start lg:justify-between"
          style={{
            minHeight: "calc(100vh - 80px)",
          }}
        >
          <Card className="my-auto w-full max-w-md backdrop-blur-sm lg:order-2">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                {pageData.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {pageData.description}
              </p>
            </CardContent>
          </Card>
          <div className="my-auto grid w-full max-w-2xl grid-cols-3 gap-4 lg:order-1 lg:grid-cols-4">
            {pageData.images.map((image, index) => (
              <motion.div
                key={index}
                whileTap={{ scale: 0.95 }}
                className={`relative aspect-square cursor-pointer overflow-hidden rounded-lg ${
                  selectedIndex === index ? "ring-2 ring-primary" : ""
                }`}
              >
                <Image
                  src={image.url || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 75vw, 100vw"
                  className="object-cover transition-transform duration-300 hover:scale-110"
                  onClick={() => {
                    setBgImage(image.url);
                    setSelectedIndex(index);
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
