"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { paintOptions } from "./paintOptions";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

export default function InteriorPaintColorTabs() {
  const [activeTab, setActiveTab] = React.useState("moonlight");
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const activeOption = paintOptions.find(
    (option) => option.value === activeTab,
  );

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
      <div className="flex min-w-full flex-col gap-x-8 gap-y-5 lg:flex-row">
        <TabsList className="grid h-full w-full grid-cols-4 gap-2 lg:max-w-72 lg:grid-cols-2">
          {paintOptions.map((option) => (
            <TabsTrigger
              key={option.value}
              value={option.value}
              className="group relative aspect-square w-full overflow-hidden border data-[state=active]:scale-90"
              style={{ backgroundColor: option.color }}
            >
              <span className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 transform bg-white py-0.5 text-black">
                {option.label}
              </span>
              <div className="absolute inset-0 rounded-sm border-2 border-transparent transition-all duration-300 ease-in-out group-data-[state=active]:border-persian-blue" />
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="w-full">
          {activeOption && (
            <TabsContent
              key={activeOption.value}
              value={activeOption.value}
              className="mt-0 grid w-full rounded-[2px] lg:grid-cols-2 lg:border"
            >
              <div className="lg:p-4">
                <h3 className="text-lg font-semibold">{activeOption.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {activeOption.description}
                </p>
                <div
                  className="mt-4 h-40 rounded-md border"
                  style={{ backgroundColor: activeOption.color }}
                />
                <hr className="my-2 lg:my-5" />

                <div className="relative overflow-hidden rounded-md border">
                  <div
                    className="aspect-video w-full"
                    style={{
                      backgroundColor:
                        activeOption.colors[hoveredIndex ?? 0].color,
                    }}
                  />
                  <p className="absolute bottom-0 z-10 mt-10 w-full bg-card text-center text-lg">
                    {activeOption.colors[hoveredIndex ?? 0].title}{" "}
                    {activeOption.colors[hoveredIndex ?? 0].name}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-6 gap-1 p-1 sm:gap-1.5 md:gap-2">
                {activeOption.colors.map(({ name, title, color }, index) => (
                  <TooltipProvider key={index} delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          onMouseEnter={() => setHoveredIndex(index)}
                          className={`group relative aspect-[4/5] w-full overflow-hidden rounded-[2px] transition-all hover:scale-[.95] md:rounded`}
                        >
                          <div
                            className="absolute inset-0"
                            style={{ backgroundColor: color }}
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-white p-1 text-center text-xs text-black">
                            <div className="font-semibold">{title}</div>
                          </div>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="overflow-hidden rounded border-0 p-0">
                        <div
                          className="relative size-64"
                          style={{ backgroundColor: color }}
                        >
                          <p className="absolute bottom-0 left-0 w-full bg-white py-1 text-center text-lg text-black">
                            {title} {name}
                          </p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ))}
              </div>
            </TabsContent>
          )}
        </div>
      </div>
    </Tabs>
  );
}
