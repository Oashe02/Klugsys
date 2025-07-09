"use client";

import type useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  TEAM,
  RESEARCH,
  SHIPPING,
  BRAND_FULL,
  ALL_BRANDS,
  SUSTAINIBILITY,
} from "@/lib/assests";
import {
  Carousel,
  CarouselItem,
  CarouselContent,
} from "@/components/ui/carousel";

const sources = [
  {
    image: BRAND_FULL,
  },
  {
    image: TEAM,
  },
  {
    image: RESEARCH,
  },
  {
    image: SUSTAINIBILITY,
  },
  {
    image: SHIPPING,
  },
  {
    image: ALL_BRANDS,
  },
];
interface Item {
  heading: string;
  title: string;
  content: string;
  image: string;
}

export default function OurValues() {
  const { locale } = useParams();
  const t = useTranslations();
  const data: LangType["Homepage"]["OurValues"] = t.raw("Homepage.OurValues");
  const items: Item[] = sources.map((item, index) => ({
    title: data.data[index].title,
    content: data.data[index].content,
    heading: data.data[index].heading,
    image: item.image,
  }));
  const [api, setApi] = useState<ReturnType<typeof useEmblaCarousel>[1]>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 10000);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
    return () => {
      clearInterval(interval);
      api.off("select", () => {});
    };
  }, [api]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full px-4 py-12 md:py-16"
    >
      <motion.h3
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-10 text-center"
      >
        <div>
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </p>
        </div>
      </motion.h3>
      <Carousel
        opts={{
          align: "start",
          loop: true,
          direction: locale == "ar" ? "rtl" : "ltr",
        }}
        className="mx-auto w-full max-w-7xl"
        setApi={setApi}
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className=""
              >
                <Card className="overflow-hidden rounded-[1px] transition-shadow duration-300 ease-in-out hover:shadow-lg">
                  <CardContent className="flex flex-col p-8 md:flex-row md:gap-x-8">
                    <div className="mb-6 w-full md:mb-0 md:w-1/2">
                      <Image
                        src={item.image}
                        alt={item.heading}
                        width={1000}
                        height={1000}
                        className="h-[350px] rounded-[1px] object-cover"
                      />
                    </div>
                    <div className="mt-4 w-full md:w-1/2">
                      <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mb-1.5 text-xl font-bold sm:text-2xl md:mb-3 md:text-3xl"
                      >
                        {item.heading}
                      </motion.h3>
                      <motion.h4
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mb-2.5 text-muted-foreground sm:text-lg md:mb-5 md:text-xl"
                      >
                        {item.title}
                      </motion.h4>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-sm leading-relaxed md:text-lg"
                      >
                        {item.content}
                      </motion.p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="mt-8 flex justify-center gap-x-3">
        {sources.map((_, index) => (
          <motion.button
            key={index}
            className={cn(
              "h-3 rounded-full",
              current === index ? "w-8 bg-primary" : "w-3 bg-foreground",
            )}
            title={"slide " + index}
            onClick={() => api?.scrollTo(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            animate={{ width: current === index ? 32 : 12 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
