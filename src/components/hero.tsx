"use client";
import type useEmblaCarousel from "embla-carousel-react";
import { motion, AnimatePresence } from "framer-motion";
import { TOLL_FREE_NUMBER } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "@/components/locale-link";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Carousel,
  CarouselNext,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  LENO,
  KONOOZ,
  CONSULT,
  MARBLES,
  DYRAFFIC,
  DYRO_COLOR,
  DYRO_FLOOR,
  UNIVEST_BIRD,
  PAINT_FLOWERS,
  WOOD_AND_METAL,
  ONLINE_SHOPPING,
} from "@/lib/assests";

interface HeroCarouselProps {
  className?: string;
}
export default function HeroCarousel({ className }: HeroCarouselProps) {
  const { locale } = useParams();
  const sources = [
    {
      buttonHref: "/#what-we-offer",
      imageUrl: UNIVEST_BIRD,
      redirect: false,
      className: "flex flex-col items-start justify-center text-white",
      imageClassName: `bg-gradient-to-r from-persian-blue to-blue-950 object-contain mix-blend-multiply ${locale == "en" ? "object-right pr-[15vw]" : "object-left pl-[15vw]"}`,
    },
    {
      imageUrl: PAINT_FLOWERS,
      className:
        "flex flex-col items-center mt-28 md:mt-52 justify-center text-persian-blue saturate-50 text-center",
      titleClassName: "font-semibold bg-white/50 px-10 py-2",
    },
    {
      imageUrl: DYRO_COLOR,
      className: "sr-only",
    },
    {
      buttonHref: "#MARBLE",
      imageUrl: MARBLES,
      redirect: false,
      className: "relative w-full h-full",
      titleClassName:
        "absolute right-[20%] top-[40%] text-2xl w-fit font-bold bg-amber-100 text-muted-foreground px-5 py-2.5 rounded",
      paragraphClassName: "sr-only",
      buttonClassName: "hidden",
      // imageClassName: "group-hover:brightness-75 transition-all",
    },
    {
      buttonHref: "#",
      imageUrl: ONLINE_SHOPPING,
      redirect: false,
      className:
        "flex flex-col items-center justify-center text-persian-blue saturate-50 text-center",
      titleClassName: "font-bold rounded bg-white/90 px-10 py-2",
      paragraphClassName: "sr-only",
    },
    {
      buttonHref: `https://wa.me/${TOLL_FREE_NUMBER}?text=Hello,%20I%20need%20advice%20on%20choosing%20the%20right%20paint%20colors%20and%20materials.%20Can%20you%20help?`,
      imageUrl: CONSULT,
      redirect: true,
      className: "flex flex-col items-center justify-center text-center mt-10",
      titleClassName:
        "text-persian-blue saturate-50 font-bold bg-white/80 px-5 py-1 rounded",
      paragraphClassName:
        "text-persian-blue saturate-50 bg-white/80 px-2 py-1 rounded",
    },
    {
      buttonHref:
        "/portfolio/decorative-paints?tab=interior&image-tab=leno#interior-images-tabs",
      imageUrl: LENO,
      redirect: false,
      className: "flex flex-col items-start justify-center",
      titleClassName: "sr-only",
      paragraphClassName: "sr-only",
    },
    {
      buttonHref:
        "/portfolio/decorative-paints?tab=interior&image-tab=konooz#interior-images-tabs",
      imageUrl: KONOOZ,
      redirect: false,
      className: "flex flex-col items-start justify-center",
      titleClassName: "sr-only",
      paragraphClassName: "sr-only",
    },
    {
      buttonHref: "/portfolio/industrial-coating/industrial-finishes",
      imageUrl: DYRO_FLOOR,
      redirect: false,
      className: "flex flex-col items-start justify-center",
      titleClassName: "sr-only",
      paragraphClassName: "sr-only",
    },
    {
      buttonHref: "/portfolio/industrial-coating/wood-and-metal",
      imageUrl: WOOD_AND_METAL,
      redirect: false,
      className:
        "flex flex-col items-center justify-center text-black text-center",
      titleClassName: "px-5 py-1 bg-white/50 rounded",
      paragraphClassName: "sr-only",
    },
    {
      buttonHref: "#10",
      imageUrl: DYRAFFIC,
      redirect: false,
      className: "",
      titleClassName: "sr-only",
      paragraphClassName: "sr-only",
    },
  ];

  const t = useTranslations();
  const data: LangType["Homepage"]["hero"] = t.raw("Homepage.hero");

  const slides = sources.map((hero, index) => ({
    title: data[index].title,
    description: data[index].description,
    buttonText: data[index].buttonText,
    ...hero,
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
      api.off("select", () => {});
    };
  }, [api]);

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
        direction: locale == "ar" ? "rtl" : "ltr",
      }}
      setApi={setApi}
      className={cn("group w-full overflow-hidden", className)}
    >
      <CarouselContent>
        <AnimatePresence initial={false}>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <motion.div className="relative w-full max-md:aspect-video md:h-[calc(100vh_-_80px)]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  quality={100}
                  fill
                  className={cn("w-full object-cover", slide.imageClassName)}
                />

                <div
                  className={cn(
                    "absolute inset-0 z-10 px-4 sm:p-12",
                    slide.className,
                  )}
                >
                  <h2
                    className={cn(
                      "mb-2 font-poppins text-lg font-bold uppercase md:mb-4 md:text-5xl",
                      slide?.titleClassName,
                    )}
                  >
                    {slide.title}
                  </h2>
                  <p
                    className={cn(
                      "mb-4 max-w-lg md:mb-8 md:text-xl",
                      slide?.paragraphClassName,
                    )}
                  >
                    {slide.description}
                  </p>
                  {slide.buttonHref && slide.buttonText ? (
                    <Link
                      passHref
                      href={slide.buttonHref}
                      target={slide.redirect ? "_blank" : "_self"}
                    >
                      <Button
                        variant="outline"
                        className={cn(
                          "rounded-[2px] border-none bg-black text-white transition-all hover:invert md:p-6 md:text-lg",
                          slide?.buttonClassName,
                        )}
                      >
                        {slide.buttonText}
                      </Button>
                    </Link>
                  ) : (
                    ""
                  )}
                </div>
              </motion.div>
            </CarouselItem>
          ))}
        </AnimatePresence>
      </CarouselContent>
      <div className="absolute bottom-1 flex w-full items-center justify-end gap-x-2 p-4 sm:bottom-5 md:bottom-10">
        <CarouselPrevious
          variant="outline"
          size="icon"
          className={cn(
            "relative left-0 bg-accent transition-all hover:invert",
            locale == "ar" && "rotate-180",
          )}
        />
        <CarouselNext
          variant="outline"
          size="icon"
          className={cn(
            "relative right-0 bg-accent transition-all hover:invert",
            locale == "ar" && "order-1 rotate-180",
          )}
        />
      </div>
      <div className="absolute bottom-4 flex w-full justify-center gap-x-2">
        {slides.map((_, index) => (
          <Button
            key={index}
            title={"slide " + Number(index + 1)}
            className={cn(
              "size-4 rounded-full border-2 border-gray-300 bg-gradient-to-b p-0 transition-all",
              index === current ? "w-8 bg-primary" : "from-gray-300 to-white",
            )}
            onClick={() => api?.scrollTo(index)}
          />
        ))}
      </div>
    </Carousel>
  );
}
