"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";

export default function WoodAndMetalHero({
  data,
}: {
  data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"]["WoodAndMetalHero"];
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://mypubblicbucket.s3.ap-south-1.amazonaws.com/woodmetal_bg.jpg)`,
        }}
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
            <CardTitle className="text-2xl font-bold">{data.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.description}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
