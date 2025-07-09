"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Tag, LifeBuoy, Sliders } from "lucide-react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

const sources = [
  {
    icon: <Shield className="size-6" />,
  },
  {
    icon: <Tag className="size-6" />,
  },
  {
    icon: <LifeBuoy className="size-6" />,
  },
  {
    icon: <Sliders className="size-6" />,
  },
];

export default function WhyChooseUs() {
  const t = useTranslations();
  const data: LangType["Homepage"]["WhyChooseUs"] = t.raw(
    "Homepage.WhyChooseUs",
  );
  const benefits = sources.map((source, index) => ({
    title: data.data[index].title,
    description: data.data[index].description,
    index,
    icon: source.icon,
  }));
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="rounded-[1px] border transition-all duration-500 ease-in-out hover:border-foreground"
            >
              <CardHeader className="flex flex-row items-center gap-x-4 pb-2">
                <div className="rounded-full border p-2">{benefit.icon}</div>
                <CardTitle className="text-xl">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
