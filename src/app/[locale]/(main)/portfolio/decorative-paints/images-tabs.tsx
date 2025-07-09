"use client";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export type TabItemsType = Record<string, { name: string; image: string }[]>;

export default function ImagesTabs({
  tabItems,
  page,
}: {
  tabItems: TabItemsType;
  page: "interior" | "exterior";
}) {
  const keys = Object.keys(tabItems);
  const params = useSearchParams();
  const router = useRouter();
  const initialTab = keys.includes(params.get("image-tab") as string)
    ? (params.get("image-tab") as string)
    : "all";
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const allProducts = Object.entries(tabItems).flatMap(([category, products]) =>
    products.map((product) => ({ ...product, category })),
  );

  const handleTabChange = (value: string) => {
    const newParams = new URLSearchParams(params);
    newParams.set("image-tab", value);
    router.replace(`?${newParams.toString()}`, { scroll: false });
    setActiveTab(value);
  };

  if (page == "exterior") {
    const temp = allProducts[1];
    allProducts[1] = allProducts[2];
    allProducts[2] = temp;
  }
  const categories = ["all", ...Object.keys(tabItems)];
  const filteredProducts =
    activeTab === "all"
      ? allProducts
      : tabItems[activeTab].map((product) => ({
          category: activeTab,
          ...product,
        }));
  return (
    <div>
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
        id="images-tabs"
      >
        <TabsList
          className={cn(
            `grid h-full w-full grid-cols-2 gap-4 rounded-[2px] bg-card sm:grid-cols-3`,
            page == "interior" ? "md:grid-cols-7" : "md:grid-cols-6",
          )}
        >
          {categories.map((category, index) => (
            <TabsTrigger
              key={category + index}
              value={category}
              className="h-10 w-full rounded-[2px] font-semibold uppercase data-[state=active]:bg-foreground/90 data-[state=active]:text-background"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="wait">
          {filteredProducts.map((product, index) => (
            <ImageCard
              key={`${product.category}-${product.name}-${index}`}
              product={product}
              className={cn(
                product.category == "dyrostone" && "row-span-2 aspect-auto",
                activeTab == "dyrostone" && "aspect-[10/13]",
              )}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ImageCard({
  product,
  className,
}: {
  product: {
    name: string;
    image: string;
    category: string;
  };
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative aspect-[8/5] w-full overflow-hidden",
        className,
      )}
    >
      <div className="absolute -top-20 z-10 w-full bg-foreground px-3 py-2 text-background transition-all duration-500 ease-in-out group-hover:top-0 sm:px-5">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p
          className={cn(
            "text-sm capitalize",
            !product.name && "text-lg font-semibold",
          )}
        >
          {product.category}
        </p>
      </div>

      {/* Dialog Trigger */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <div className="relative h-full w-full cursor-pointer border">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </DialogTrigger>

        {/* Dialog Content */}
        <DialogContent className="max-w-[80%] sm:max-w-[90%] lg:max-w-[80%] xl:max-w-[75%]">
          <Image
            src={product.image}
            alt={product.name}
            width={0}
            height={0}
            sizes="100vw"
            className="h-auto w-full object-cover"
          />
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
