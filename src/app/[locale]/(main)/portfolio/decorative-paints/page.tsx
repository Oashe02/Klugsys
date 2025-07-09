"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams, useRouter } from "next/navigation";
import { DECORATIVE_PAINTS } from "@/lib/assests";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import InteriorPaint from "./interior";
import ExteriorPaint from "./exterior";
import Image from "next/image";

export default function DecorativePaints() {
  const params = useSearchParams();
  const router = useRouter();
  const currentTab = params.get("tab") || "interior";

  const handleTabChange = (value: string) => {
    const newParams = new URLSearchParams(params);
    newParams.set("tab", value);
    router.replace(`?${newParams.toString()}`, { scroll: false });
  };

  const t = useTranslations();
  const data: LangType["PortfolioPage"]["decorativePaints"] = t.raw(
    "PortfolioPage.decorativePaints",
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full">
        <Image
          src={DECORATIVE_PAINTS}
          alt="Paint Store Hero Image"
          fill
          sizes="(max-width: 768px) 75vw, 100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <h2 className="text-center text-4xl font-bold text-white md:text-6xl">
            {data.heroTitle}
          </h2>
        </div>
      </div>

      {/* Tabs Section */}
      <section className="mx-auto mt-8 w-full overflow-hidden p-4">
        <Tabs defaultValue={currentTab} onValueChange={handleTabChange}>
          <div className="mx-auto w-full max-w-7xl">
            <TabsList className="mx-auto h-14 w-full bg-card p-1.5">
              <TabsTrigger
                value="interior"
                className="h-full w-full text-lg font-semibold uppercase data-[state=active]:bg-[#003057] data-[state=active]:text-white md:text-xl"
              >
                {data.tabs.interior.title}
              </TabsTrigger>
              <TabsTrigger
                value="exterior"
                className="h-full w-full text-lg font-semibold uppercase data-[state=active]:bg-[#003057] data-[state=active]:text-white md:text-xl"
              >
                {data.tabs.exterior.title}
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="interior">
            <InteriorPaint />
          </TabsContent>
          <TabsContent value="exterior">
            <ExteriorPaint />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
