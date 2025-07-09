"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { Star } from "lucide-react";

export default function Testimonials() {
  const t = useTranslations();
  const data: LangType["Homepage"]["Testimonials"] = t.raw(
    "Homepage.Testimonials",
  );
  const testimonials = data.data;
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title}
          </h2>
          <h3 className="mx-auto max-w-2xl text-muted-foreground">
            {data.subTitle}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="rounded-[1px]">
              <CardContent className="p-6">
                <div className="mb-4 flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-current text-yellow-400"
                    />
                  ))}
                </div>
                <p className="mb-4">{testimonial.text}</p>
                <p className="font-semibold">{testimonial.author}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
