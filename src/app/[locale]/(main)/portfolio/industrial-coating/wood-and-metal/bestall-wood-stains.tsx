"use client";

import Image from "next/image";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

// If you have a defined type like LangType
import { LangType } from "@/types/lang";

const base = "https://mypubblicbucket.s3.ap-south-1.amazonaws.com/";
const colors = [
  { id: "901", name: "Natural Oak", url: base + "Naturaloak.jpg" },
  { id: "7685", name: "Light Oak", url: base + "lightoak.jpg" },
  { id: "30235", name: "Medium Oak", url: base + "mediumoak.jpg" },
  { id: "6565", name: "Mahagony", url: base + "mahagony.jpg" },
  { id: "7683", name: "Walnut", url: base + "walnut.jpg" },
  { id: "7684", name: "Dark Oak", url: base + "darkoak.jpg" },
  { id: "6566", name: "Dark Mahagony", url: base + "darkmahagony.jpg" },
  { id: "8176", name: "Dark Walnut", url: base + "darkwalnut.jpg" },
  { id: "8901", name: "Black", url: base + "black.jpg" },
];

export default function BestallWoodStains({
  data,
}: {
  data: LangType["PortfolioPage"]["industrialCoating"]["WoodAndMetal"]["BestallWoodStains"];
}) {
  return (
    <section className="overflow-hidden px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          {/* Localized Title */}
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
            </span>
          </h2>

          {/* Localized Description */}
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {data.description}
          </p>
        </div>

        <div className="mx-auto mt-0 flex h-full w-full max-w-xl flex-col gap-4 rounded-[2px] md:flex-row">
          <div className="relative grid h-fit w-full grid-cols-3 gap-1 md:min-w-[33%]">
            {colors.slice(0, 6).map(({ name, id, url }, index) => (
              <TooltipProvider key={index} delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="group relative aspect-[7/6] w-full cursor-pointer overflow-hidden rounded-[2px] border transition-all ease-out hover:scale-[.95] md:aspect-[3/2]">
                      <Image src={url} alt={name} fill sizes="100vw" />
                      <div className="absolute bottom-0 left-0 right-0 overflow-hidden truncate text-ellipsis whitespace-nowrap bg-white object-cover p-1 text-center text-sm text-black">
                        {name}
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="overflow-hidden rounded border-0 p-0">
                    <div className="relative size-64 md:size-80">
                      <Image src={url} alt={name} fill sizes="100vw" />
                      <p className="absolute bottom-0 left-0 w-full bg-white py-1 text-center text-lg text-black">
                        {id} {name}
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}

            {/* Middle Images */}
            <Image
              src="https://mypubblicbucket.s3.ap-south-1.amazonaws.com/leftchair.jpg"
              alt="left chair"
              width={500}
              height={500}
              className="aspect-[7/6] w-full object-cover md:aspect-[3/2]"
            />
            <Image
              src="https://mypubblicbucket.s3.ap-south-1.amazonaws.com/rightchair.png"
              alt="right chair"
              width={500}
              height={500}
              className="col-span-2 aspect-[7/3] w-full object-cover md:aspect-[3/1]"
            />

            {colors.slice(6, colors.length).map(({ name, id, url }, index) => (
              <TooltipProvider key={index} delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="group relative aspect-[7/6] w-full cursor-pointer overflow-hidden rounded-[2px] border transition-all ease-out hover:scale-[.95] md:aspect-[3/2]">
                      <Image
                        src={url}
                        alt={name}
                        fill
                        sizes="100vw"
                        style={{ objectFit: "cover" }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 overflow-hidden truncate text-ellipsis whitespace-nowrap bg-white p-1 text-center text-sm text-black">
                        {name}
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="overflow-hidden rounded border-0 p-0">
                    <div className="relative size-64">
                      <Image src={url} alt={name} fill sizes="100vw" />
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
