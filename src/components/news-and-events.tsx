"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Calendar, Coffee, Flag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  UNIVEST_VIDEO,
  COFFE_DAY_CELEBRATION,
  EMPLOYEE_OF_THE_MONTH,
  WORLD_QUALITY_DAY_CELEBRATION,
  OPENING_SHOWROOM,
  OPENING_SHOWROOM_TWO,
  OPENING_SHOWROOM_THREE
} from "@/lib/assests";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom"
import "yet-another-react-lightbox/plugins/captions.css"
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";




export default function NewsAndEvents() {
  const slides = [
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04762.jpg",
      width: 1200,
      height: 800,
    },

    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04587.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04595.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04757.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04635.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04822.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04752.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04838.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04660.jpg",
      width: 1200,
      height: 800,
    },
    {
      src: "https://d33609liqwio9r.cloudfront.net/DSC04582.jpg",
      width: 1200,
      height: 800,
    },

  ];


  const [open, setOpen] = useState(false);
  const captionsRef = useRef(null)
  const ZoomRef = useRef(null)



  const t = useTranslations();
  const data: LangType["Homepage"]["NewsAndEvents"] = t.raw(
    "Homepage.NewsAndEvents",
  );

  const fadeInUp = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="mb-10 text-center">
        <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
          {data.title}
        </h2>
        <h3 className="mx-auto max-w-2xl text-muted-foreground">
          {data.subTitle}
        </h3>
      </div>

      <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* world quality day */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
          <Card className="h-full rounded-[1px]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="text-brown-600 h-5 w-5" />
                {data.data[0].title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={WORLD_QUALITY_DAY_CELEBRATION}
                  alt="World Quality Day"
                  fill
                  sizes="(max-width: 768px) 75vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground">
                {data.data[0].description}
              </p>
              <div className="mt-6">
                <Button variant="outline" onClick={() => setOpen(true)}>
                  {data.readmore}
                </Button>
                <Lightbox
                  open={open}
                  plugins={[Thumbnails, Zoom]}
                  zoom={{ ref: ZoomRef }}
                  captions={{ ref: captionsRef }}
                  close={() => setOpen(false)}
                  slides={slides}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
        {/* Employee of the Month Card - Elevated */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.3 }}
          className="relative z-10 md:-mt-6"
        >
          <Card className="h-full rounded-[1px] border-2 border-primary/30 shadow-xl">
            <CardHeader className="bg-navy-600 rounded-t-lg text-center">
              <CardTitle className="mb-2 flex items-center justify-center gap-2">
                <Calendar className="h-5 w-5" />
                {data.data[1].title}
              </CardTitle>
              <Badge variant="secondary" className="mx-auto">
                August 2024
              </Badge>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-4">
                <Image
                  src={EMPLOYEE_OF_THE_MONTH}
                  alt="Employee of the Month"
                  width={600}
                  height={400}
                  className="mx-auto rounded-lg"
                />
                <div className="text-center">
                  <p className="text-lg font-semibold">
                    {data.data[1].description}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    {data.data[1].additional}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        {/* Saudi National Day Card */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
          <Card className="h-full rounded-[1px]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="h-5 w-5 text-green-600" />
                {data.data[2].title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4 aspect-video overflow-hidden rounded-lg">
                <video controls className="w-full">
                  <source src={UNIVEST_VIDEO} />
                </video>
              </div>
              <p className="text-muted-foreground">
                {data.data[2].description}
              </p>
              <p className="mt-4 text-muted-foreground">
                {data.data[2].additional}
              </p>
            </CardContent>
          </Card>
        </motion.div>



        {/* International Coffee Day Card */}
        <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
          <Card className="h-full rounded-[1px]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coffee className="text-brown-600 h-5 w-5" />
                {data.data[3].title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={COFFE_DAY_CELEBRATION}
                  alt="International Coffee Day celebration"
                  fill
                  sizes="(max-width: 768px) 75vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground">
                {data.data[3].description}
              </p>
              <p className="mt-4 text-muted-foreground">
                {data.data[3].additional}
              </p>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}
