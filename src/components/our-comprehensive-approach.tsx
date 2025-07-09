"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LOGISTICS, PRODUCTION, QUALITY_CONTROL, RND } from "@/lib/assests";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import Image from "next/image";

const sources = [
  {
    image: RND,
  },
  {
    image: PRODUCTION,
  },
  {
    image: QUALITY_CONTROL,
  },
  {
    image: LOGISTICS,
  },
];
interface Department {
  id: string;
  title: string;
  image: string;
  description: string;
  additionalInfo: string;
}

export default function OurComprehensiveApproach() {
  const t = useTranslations();
  const data: LangType["Homepage"]["OurComprehensiveApproach"] = t.raw(
    "Homepage.OurComprehensiveApproach",
  );
  const departments: Department[] = sources.map((source, index) => ({
    id: data.data[index].id,
    title: data.data[index].title,
    description: data.data[index].description,
    additionalInfo: data.data[index].additionalInfo,
    image: source.image,
  }));
  return (
    <section className="w-full px-4 pt-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </div>
        <Tabs defaultValue="research">
          <TabsList className="grid size-full grid-cols-2 gap-4 rounded bg-card p-1.5 md:grid-cols-4">
            {departments.map((dept) => (
              <TabsTrigger
                key={dept.id}
                value={dept.id}
                className="h-full rounded text-sm data-[state=active]:bg-[#003057] data-[state=active]:text-white md:text-base"
              >
                {dept.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {departments.map((dept) => (
            <TabsContent key={dept.id} value={dept.id} className="mt-6">
              <motion.div
                initial={{ opacity: 0.5, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative aspect-[12/5] w-full overflow-hidden rounded-[1px]"
                >
                  <Image
                    src={dept.image}
                    alt={dept.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h2 className="mb-4 text-3xl font-bold">{dept.title}</h2>
                  <p className="mb-4 text-gray-700 dark:text-gray-300">
                    {dept.description}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {dept.additionalInfo}
                  </p>
                </motion.div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
