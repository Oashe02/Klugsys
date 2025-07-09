"use client";
import { SocialResponsibiltyCard } from "@/components/social-responsibility-card";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import {
  SOCIAL_RESPONSIBILITY_1,
  SOCIAL_RESPONSIBILITY_2,
  SOCIAL_RESPONSIBILITY_3,
  SOCIAL_RESPONSIBILITY_4,
} from "@/lib/assests";

const sources = [
  {
    image: SOCIAL_RESPONSIBILITY_1,
    detailImage: SOCIAL_RESPONSIBILITY_1,
    slug: "1",
  },
  {
    image: SOCIAL_RESPONSIBILITY_2,
    detailImage: SOCIAL_RESPONSIBILITY_2,
    slug: "2",
  },
  {
    image: SOCIAL_RESPONSIBILITY_3,
    detailImage: SOCIAL_RESPONSIBILITY_4,
    slug: "3",
  },
];

export default function SocialResponsibilty() {
  const t = useTranslations();

  const data: LangType["SocialResponsibiltyPage"] = t.raw(
    "SocialResponsibiltyPage",
  );
  const responsibilities = sources.map((resp, index) => ({
    ...data.data[index],
    ...resp,
  }));

  return (
    <section className="px-4 pt-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
        >
          {responsibilities.map((responsibility, index) => (
            <SocialResponsibiltyCard
              data={responsibility}
              index={index}
              key={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
