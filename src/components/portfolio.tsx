"use client";
import { DECORATIVE_PAINTS, INDUSTRIAL_COATING } from "@/lib/assests";
import { Card, CardContent } from "@/components/ui/card";
import Link from "@/components/locale-link";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const sources = [
  {
    image: DECORATIVE_PAINTS,
    href: "/portfolio/decorative-paints",
  },
  {
    image: INDUSTRIAL_COATING,
    href: "/portfolio/industrial-coating",
  },
];

export default function Portfolio({
  isOtherPage = false,
}: {
  isOtherPage?: boolean;
}) {
  const t = useTranslations();
  const data: LangType["PortfolioPage"] = t.raw("PortfolioPage");
  const portfolioItems = sources.map((item, index) => ({
    title: data.data[index].title,
    description: data.data[index].description,
    ...item,
  }));
  return (
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-10 text-center"
      >
        <h2
          className={cn(
            "mb-4 text-4xl font-bold md:text-5xl",
            isOtherPage ? "text-white" : "text-foreground",
          )}
        >
          {data.title}
        </h2>
        <p
          className={cn(
            "mx-auto max-w-2xl",
            isOtherPage ? "text-white" : "text-muted-foreground",
          )}
        >
          {data.subTitle}
        </p>
      </motion.div>
      <div className="mx-auto grid max-w-4xl grid-cols-1 place-content-center gap-6 sm:grid-cols-2 md:gap-8">
        {portfolioItems.map((item, index) => (
          <PortfolioItem
            key={index}
            item={item}
            index={index}
            isOtherPage={isOtherPage}
          />
        ))}
      </div>
    </div>
  );
}

function PortfolioItem({
  item,
  index,
  isOtherPage,
}: {
  item: { image: string; title: string; description: string; href: string };
  index: number;
  isOtherPage: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.3 }}
      className={cn(
        "rounded-sm",
        !isOtherPage &&
          "border transition-all duration-300 ease-in-out hover:[box-shadow:0px_0px_20px_rgba(180,180,180)] dark:hover:[box-shadow:0px_0px_20px_rgb(150,150,150)]",
      )}
    >
      <Card className="overflow-hidden rounded-sm border-none transition-all duration-500 ease-in-out">
        <CardContent className="p-0">
          <Link href={item.href} passHref>
            <div className="relative h-48 md:h-64">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="mb-1 text-lg font-semibold sm:text-xl">
                {item.title}
              </h2>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
