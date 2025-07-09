"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "@/components/locale-link";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

const sources = [
  {
    image:
      "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/woodandmetal.jpg",
    href: "/portfolio/industrial-coating/wood-and-metal",
  },
  {
    image:
      "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/industrialfinishes.jpg",
    href: "/portfolio/industrial-coating/industrial-finishes",
  },
  {
    image:
      "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/cancoatings.jpg",
    href: "/portfolio/industrial-coating/can-coatings",
  },
  {
    image:
      "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/coilcoatings.jpg",
    href: "/portfolio/industrial-coating/coil-coatings",
  },
  {
    image: "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/adhesive.jpg",
    href: "/portfolio/industrial-coating/adhesives",
  },
];

export default function IndustrialCoating() {
  const t = useTranslations();
  const data: LangType["PortfolioPage"]["industrialCoating"] = t.raw(
    "PortfolioPage.industrialCoating",
  );
  const industrialCoatingsItems = sources.map((item, index) => ({
    title: data.data[index].title,
    description: data.data[index].description,
    ...item,
  }));
  return (
    <section
      className="w-full px-4 py-12"
      style={{
        minHeight: "calc(82vh)",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-3xl font-bold"
      >
        {data.title}
      </motion.h1>
      <div className="mx-auto grid h-full max-w-5xl grid-cols-2 place-content-center gap-3 md:gap-6 lg:grid-cols-3">
        {industrialCoatingsItems.map((item, index) => (
          <PortfolioItem key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

function PortfolioItem({
  item,
  index,
}: {
  item: { image: string; title: string; description: string; href: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.3 }}
    >
      <motion.div>
        <Card className="overflow-hidden rounded-sm border transition-all duration-500 ease-in-out hover:border-foreground">
          <CardContent className="p-0">
            <Link href={item.href} passHref>
              <div className="relative aspect-[5/6] h-full w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={700}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="mb-2 text-xl font-semibold">{item.title}</h2>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
