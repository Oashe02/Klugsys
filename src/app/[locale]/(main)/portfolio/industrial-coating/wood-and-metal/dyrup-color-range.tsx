"use client";

import { LangType } from "@/types/lang";
import Image from "next/image";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

const colors = [
  { id: "6187", name: "Maroon", color: "#5f1c15" },
  { id: "650", name: "Corel Lips", color: "#ad2125" },
  { id: "630", name: "Red Brick", color: "#d63e27" },
  { id: "6162", name: "Seville Orange", color: "#e75a24" },
  { id: "3602", name: "Harvest", color: "#eb862b" },
  { id: "6517", name: "Coral", color: "#d8928c" },
  { id: "6343", name: "Rose", color: "#f8c4bb" },
  { id: "6573", name: "Light Blush", color: "#f8d5c8" },
  { id: "6304", name: "Pearl", color: "#f5e4d8" },
  { id: "4332", name: "Velvet Blush", color: "#d5ccd8" },
  { id: "460", name: "Satin Blue", color: "#0b3b59" },
  { id: "4334", name: "Gulf Blue", color: "#175082" },
  { id: "452", name: "Midnight", color: "#19588b" },
  { id: "420", name: "Sky Blue", color: "#458bc2" },
  { id: "4442", name: "Mirage", color: "#87b4cc" },
  { id: "404", name: "Sea Blue", color: "#89bfcf" },
  { id: "4445", name: "Moon Rise", color: "#d6e0d3" },
  { id: "4330", name: "Porcelain", color: "#d0d4d0" },
  { id: "802", name: "Granite", color: "#ded7c3" },
  { id: "301", name: "Tuscan", color: "#d7caa7" },
  { id: "5466", name: "Verdant Delight", color: "#223720" },
  { id: "552", name: "Rain Forest", color: "#174422" },
  { id: "555", name: "Emerald", color: "#195a2f" },
  { id: "5065", name: "Safari Green", color: "#1f724e" },
  { id: "4467", name: "Sea Foam", color: "#4f8d8f" },
  { id: "5534", name: "Lilly", color: "#4eb05b" },
  { id: "5366", name: "Pistachio", color: "#94ce90" },
  { id: "5506", name: "Aqua", color: "#96cbad" },
  { id: "5359", name: "Silk Green", color: "#c9e1be" },
  { id: "3925", name: "Bittersweet", color: "#c6bb9f" },
  { id: "7180", name: "Mountain Brown", color: "#4c3724" },
  { id: "7181", name: "Café Au Lait", color: "#895128" },
  { id: "3319", name: "Mustard", color: "#9e772b" },
  { id: "3236", name: "Cappuccino", color: "#d9b988" },
  { id: "350", name: "Canary", color: "#f0b41a" },
  { id: "345", name: "Sun Flowe", color: "#f6c912" },
  { id: "3080", name: "Sea Oyster", color: "#f1e2b1" },
  { id: "3592", name: "Diamond", color: "#efe8c8" },
  { id: "30026", name: "Sugar", color: "#f6e8c1" },
  { id: "3121", name: "Sands", color: "#f4e7b7" },
  { id: "7339", name: "Desert Hills", color: "#d4c2a5" },
  { id: "7311", name: "Palm Pigeon", color: "#c0b798" },
  { id: "219", name: "Seagull", color: "#a0a297" },
  { id: "220", name: "Ordwaz Grey", color: "#636865" },
  { id: "820", name: "Quick Silver", color: "#859193" },
];

export default function DyrupColorRange({
  data,
}: {
  data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"]["DyrupColorRange"];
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
          <div className="w-full md:w-1/3">
            <Image
              src={
                "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/woodmwnt_detailpage.jpg"
              }
              alt="DYRUP WOOD & METAL COLOUR RANGE"
              width={700}
              height={700}
              className="h-full w-full rounded object-cover"
            />
          </div>
          <div className="grid h-fit w-full grid-cols-5 gap-1 sm:grid-cols-6 md:w-2/3 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-9">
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
