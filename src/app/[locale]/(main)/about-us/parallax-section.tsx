"use client";

import ParallaxImage from "@/components/parallaxImageContainer";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "next/navigation";
import {
  Carousel,
  CarouselApi,
  CarouselItem,
  CarouselContent,
} from "@/components/ui/carousel";

export function ParallaxSection({
  parallaxImages,
}: {
  parallaxImages: {
    src: string;
    alt: string;
    text: string;
  }[];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [, setCurrent] = useState(0);

  const scrollNext = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);
  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });

    const autoSwipeInterval = setInterval(() => {
      scrollNext();
    }, 5000);

    return () => {
      clearInterval(autoSwipeInterval);
    };
  }, [api, scrollNext]);
  const { locale } = useParams();
  return (
    <section className="py-8">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
          direction: locale == "ar" ? "rtl" : "ltr",
        }}
      >
        <CarouselContent>
          <AnimatePresence initial={false} mode="wait">
            {parallaxImages.map((image, index) => (
              <CarouselItem key={index}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full"
                >
                  <ParallaxImage
                    alt={image.alt}
                    src={image.src}
                    text={image.text}
                    className="md:aspect-[7/3]"
                    imageClassName={
                      !image.text
                        ? "brightness-100 group-hover:brightness-75"
                        : ""
                    }
                  />
                </motion.div>
              </CarouselItem>
            ))}
          </AnimatePresence>
        </CarouselContent>
      </Carousel>
    </section>
  );
}
