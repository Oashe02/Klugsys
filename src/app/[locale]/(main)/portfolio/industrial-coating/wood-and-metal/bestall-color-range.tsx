"use client";

import Image from "next/image";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
// If you have a type definition like LangType:
import { LangType } from "@/types/lang";

const colors = [
  { id: "6187", name: "Maroon", color: "#5f1c15" },
  { id: "6578", name: "Red", color: "#b82526" },
  { id: "6162", name: "Orange", color: "#e15626" },
  { id: "30257", name: "Chrome Yellow", color: "#fec91d" },
  { id: "30256", name: "Lemon Yellow", color: "#f8e225" },
  { id: "4470", name: "Blue", color: "#122a4d" },
  { id: "5250", name: "Green", color: "#20582d" },
  { id: "2590", name: "Grey", color: "#5b6a64" },
  { id: "7703", name: "Dark Brown", color: "#513e2a" },
  { id: "7702", name: "Golden Brown", color: "#965a29" },
  { id: "3227", name: "Yellow Oxide", color: "#a6812d" },
  { id: "30259", name: "Caterpillar", color: "#c3a335" },
  { id: "824", name: "Silver", color: "#959f9e" },
];

export default function BestallColorRange({
  data,
}: {
  data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"]["BestallColorRange"];
}) {
  return (
    <section className="overflow-hidden px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          {/* Use the title segments from the data prop */}
          <h2 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
            {data.title.first}{" "}
            <span>
              <span className="font-extrabold text-pigment-green">
                {data.title.second}
              </span>{" "}
              &{" "}
              <span className="font-extrabold text-persian-blue">
                {data.title.third}
              </span>
            </span>{" "}
            {data.title.fourth}
          </h2>

          {/* Use the description from the data prop */}
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.description}
          </p>
        </div>

        <div className="mt-0 flex w-full flex-col gap-4 rounded-[2px] md:flex-row">
          <div className="mx-auto grid h-fit w-full max-w-4xl grid-cols-5 gap-1">
            {colors.map(({ name, id, color }, index) => (
              <TooltipProvider key={index} delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded border transition-all ease-out hover:scale-[.95]">
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: color }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 overflow-hidden truncate text-ellipsis whitespace-nowrap bg-white p-1 text-center text-xs text-black md:text-sm">
                        {name}
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="overflow-hidden rounded border-0 p-0">
                    <div
                      className="relative size-64 md:size-80"
                      style={{ backgroundColor: color }}
                    >
                      <p className="absolute bottom-0 left-0 w-full bg-white py-1 text-center text-lg text-black">
                        {id} {name}
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
