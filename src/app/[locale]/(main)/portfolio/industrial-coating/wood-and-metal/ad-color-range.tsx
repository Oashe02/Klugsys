"use client";

import Image from "next/image";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { LangType } from "@/types/lang";

const colors = [
  { id: "6187", name: "Maroon", color: "#5f1d15" },
  { id: "6578", name: "Signal Red", color: "#b72526" },
  { id: "6575", name: "Orange", color: "#df4427" },
  { id: "30257", name: "A..D Yellow", color: "#fec91d" },
  { id: "30256", name: "Lemon Yellow", color: "#fae025" },
  { id: "7703", name: "Dark Brown", color: "#513d2a" },
  { id: "7702", name: "Golden Brown", color: "#965a28" },
  { id: "3227", name: "Mustard", color: "#a6802d" },
  { id: "30259", name: "Caterpillar", color: "#c2a133" },
  { id: "3619", name: "Dark Beige", color: "#cbb483" },
  { id: "4470", name: "Dark Blue", color: "#122a4d" },
  { id: "4471", name: "Oxford Blue", color: "#1e3364" },
  { id: "4469", name: "Sea Blue", color: "#4993cf" },
  { id: "6574", name: "Lilac", color: "#dfcce0" },
  { id: "2590", name: "Dark Grey", color: "#5b6a64" },
  { id: "5250", name: "Green", color: "#23582c" },
  { id: "5545", name: "Forest Green", color: "#164c47" },
  { id: "5544", name: "Grass Green", color: "#266434" },
  { id: "5546", name: "Pistache Green", color: "#b7dcae" },
  { id: "2591", name: "Light Grey", color: "#abaa9d" },
  { id: "3618", name: "Sand Beach", color: "#e8dba3" },
  { id: "30260", name: "Magnolia", color: "#f6ecba" },
  { id: "30258", name: "Ivory", color: "#faf3ce" },
  { id: "2202", name: "Oyster White", color: "#f2eccc" },
  { id: "824", name: "Aluminum", color: "#959e9d" },
];

export default function ADColorRange({
  data,
}: {
  data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"]["ADColorRange"];
}) {
  return (
    <section className="overflow-hidden px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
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
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.description}
          </p>
        </div>
        <div className="mt-0 flex w-full flex-col gap-4 rounded-[2px] md:flex-row">
          <div className="w-full md:w-2/5">
            <Image
              src={
                "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/adwoodmetalcolour_rangeleft.png"
              }
              alt="A..D WOOD & METAL COLOUR RANGE"
              width={1000}
              height={1000}
              className="h-full w-full rounded object-cover"
            />
          </div>
          <div className="grid h-fit w-full grid-cols-5 gap-1 sm:grid-cols-6 md:w-3/4 md:grid-cols-7">
            {colors.map(({ name, id, color }, index) => (
              <TooltipProvider key={index} delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-[2px] border transition-all ease-out hover:scale-[.95]">
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: color }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 overflow-hidden truncate text-ellipsis whitespace-nowrap bg-white p-1 text-center text-xs text-black">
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
