"use client";

import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Carousel,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import {
   DIYAR_EN,
  BRAND_AD,
  BRAND_DYRUP,
  BRAND_BESTALL,
  BRAND_STIKTITE,
} from "@/lib/assests";

const sources = [
    {
    image: DIYAR_EN,
    className: "absolute top-1/2 left-[10%] transform -translate-y-1/2",
    paragraphClassName: "text-xl text-white max-w-md text-left",
  },
  {
    image: BRAND_DYRUP,
    className: "top-[27%] left-[5%]",
    paragraphClassName: "text-lg text-white max-w-md text-justify",
  },
  {
    image: BRAND_AD,
    className: "mt-12 w-full h-full lg:flex justify-center items-center",
    paragraphClassName: "max-w-sm text-black text-justify",
  },
  {
    image: BRAND_STIKTITE,
    className: "bottom-[20%] right-[9%]",
    paragraphClassName: "max-w-sm text-black text-justify",
  },
  {
    image: BRAND_BESTALL,
    className: "top-[28%] right-[3%]",
    paragraphClassName: "max-w-xs text-black text-justify",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};




export default function OurBrand() {
  const t = useTranslations();
  const data: LangType["OurBrandPage"] = t.raw("OurBrandPage");

  const { locale } = useParams();

  const brandItems = sources.map((source, index) => ({
    ...source,
    title: data.data[index].title,
    description: data.data[index].description,
  }));

  const [api, setApi] = useState<ReturnType<typeof useEmblaCarousel>[1]>();

  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 7500);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
    return () => {
      clearInterval(interval);
      api.off("select", () => { });
    };
  }, [api]);

  return (
    <div className="relative overflow-hidden px-4 py-5 md:py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-3.5 max-w-2xl text-center sm:mb-5">
          <motion.span
            className="text-sm font-semibold uppercase tracking-wider text-muted-foreground"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {data.title}
          </motion.span>
          <motion.h1
            className="text-4xl font-bold tracking-tight lg:text-5xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {data.subTitle}
          </motion.h1>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
              direction: locale === "ar" ? "rtl" : "ltr",
            }}
            setApi={setApi}
            className="group w-full"
          >
            <CarouselContent>
              <AnimatePresence initial={false}>
                {brandItems.map((slide, index) => (
                  <CarouselItem key={index}>
                    <motion.div className="relative aspect-video w-full border border-white/0">
                      <Image
                        src={slide.image || "/placeholder.svg"}
                        alt={slide.title}
                        fill
                        sizes="100vw"
                        priority
                        loading="eager"
                        className="object-cover"
                      />
                      <div
                        className={cn(
                          "hidden text-black lg:absolute lg:block",
                          slide.className,
                        )}
                      >
                        <p className={slide?.paragraphClassName}>
                          {slide.description}
                        </p>
                      </div>
                    </motion.div>

                    <p className="text-justify lg:hidden">
                      {slide.description}
                    </p>
                  </CarouselItem>
                ))}
              </AnimatePresence>
            </CarouselContent>
            <div className="absolute inset-0 flex items-center">
              <div className="relative inset-0 flex w-full items-center justify-between">
                <CarouselPrevious
                  variant="outline"
                  size="icon"
                  className={cn(
                    "absolute left-0 bg-accent transition-all hover:invert",
                    locale == "ar" && "rotate-180",
                  )}
                />
                <CarouselNext
                  variant="outline"
                  size="icon"
                  className={cn(
                    "absolute right-0 bg-accent transition-all hover:invert",
                    locale == "ar" && "order-1 rotate-180",
                  )}
                />
              </div>
            </div>
          </Carousel>
          <div className="mt-4 flex w-full justify-center gap-x-2">
            {brandItems.map((_, index) => (
              <Button
                key={index}
                title={"slide " + index}
                className={cn(
                  "size-3 rounded-full p-0 transition-all duration-300",
                  index === current ? "w-6 bg-primary" : "bg-foreground",
                )}
                onClick={() => api?.scrollTo(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
