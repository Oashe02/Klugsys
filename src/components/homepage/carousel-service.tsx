"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { ChevronUp, ChevronDown, ArrowUp, ArrowDown } from "lucide-react";
import { Meteors } from "../services/ui/meteor";
import { HoverEffect } from "../services/ui/hover-effect";
import Image from "next/image";

const capabilities = [
  {
    title: "Custom AI Agent Development",
    description:
      "Design and build bespoke, autonomous agents for unique operational challenges, specializing in multi-agent systems and complex workflow automation.",
  },
  {
    title: "Generative AI & LLM Integration:",
    description:
      "Leverage state-of-the-art large language models and Generative AI (fine-tuning, RAG) to equip agents with advanced reasoning, natural language understanding, and content-generation capabilities.",
  },
  {
    title: "Full Stack Development & Enterprise Software",
    description: "Comprehensive development of scalable web,",
  },
  {
    title: "Cloud Infrastructure & DevOps",
    description:
      "Build robust, scalable cloud infrastructure with automated deployment pipelines and monitoring solutions.",
  },
  {
    title: "Data Analytics & Machine Learning",
    description:
      "Transform raw data into actionable insights using advanced analytics and machine learning algorithms.",
  },
  {
    title: "Cybersecurity Solutions",
    description:
      "Implement comprehensive security measures to protect your digital assets and ensure compliance.",
  },
];

export default function CaraouselService() {
  const [currentIndex, setCurrentIndex] = useState(1); // Start with middle card active
  const [isAnimating, setIsAnimating] = useState(false);

  const scrollUp = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) =>
      prev === 0 ? capabilities.length - 1 : prev - 1,
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const scrollDown = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) =>
      prev === capabilities.length - 1 ? 0 : prev + 1,
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const getVisibleCards = () => {
    const prevIndex =
      currentIndex === 0 ? capabilities.length - 1 : currentIndex - 1;
    const nextIndex =
      currentIndex === capabilities.length - 1 ? 0 : currentIndex + 1;

    return [
      { ...capabilities[prevIndex], position: "top", index: prevIndex },
      {
        ...capabilities[currentIndex],
        position: "middle",
        index: currentIndex,
      },
      { ...capabilities[nextIndex], position: "bottom", index: nextIndex },
    ];
  };

  const visibleCards = getVisibleCards();

  return (
    <div className="min-h-screen w-full bg-white p-8">
      <div className="mx-auto grid max-w-7xl items-start gap-20 lg:grid-cols-2">
        {/* Left Content */}
        <div className="space-y-8 pt-8">
          <div>
            <h1 className="mb-8 bg-gradient-to-r from-[#767376] to-[#c456f3] bg-clip-text text-5xl font-bold leading-tight text-transparent">
              Our Core
              <br />
              Capabilities
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-gray-600">
              We offer an end-to-end suite of services focused on developing and
              deploying high impact technology solutions. Our approach is
              grounded in deep technical expertise and a relentless focus on
              your strategic goals.
            </p>
          </div>
        </div>

        {/* Right Content - Cards with Navigation */}
        <div className="relative pt-8">
          {/* Vertical Navigation Arrows */}
          <div className="absolute top-10 z-20 -ml-28 flex flex-col items-center gap-6">
            <button
              onClick={scrollUp}
              disabled={isAnimating}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-black shadow-md transition-all duration-200 hover:bg-[#252424] hover:shadow-lg disabled:opacity-50"
            >
              <ArrowUp className="h-6 w-6 text-white" />
            </button>
            <button
              onClick={scrollDown}
              disabled={isAnimating}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-[#904AC9] shadow-md transition-all duration-200 hover:bg-[#9b71bd] hover:shadow-lg disabled:opacity-50"
            >
              <ArrowDown className="h-6 w-6 text-white" />
            </button>
            <div className="mt-4 h-96 w-[2px] rounded-full bg-[#8B71FE]" />
          </div>

          {/* Connection Line and Dots */}
          {/* <div className="absolute bottom-0 left-0 top-0 z-10 flex flex-col items-center justify-center">
            <div className="flex flex-col items-center space-y-12">
              <div className="h-2 w-2 rounded-full bg-gray-800 transition-all duration-500"></div>
              <div className="h-20 w-px bg-gray-300"></div>
              <div className="h-2 w-2 rounded-full bg-purple-500 transition-all duration-500"></div>
              <div className="h-20 w-px bg-gray-300"></div>
              <div className="h-2 w-2 rounded-full bg-gray-400 transition-all duration-500"></div>
            </div>
          </div> */}

          {/* Cards Container */}
          <div className="relative mr-20 space-y-6">
            {/* Curved Gradient Image */}
            <div className="">
              <Image
                src="/assets/home/curved-gradient.png"
                alt="Curved Gradient"
                fill
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[600px]"
                style={{ filter: "blur(2px)" }}
              />
            </div>
            {visibleCards.map((card, index) => (
              <div
                key={`${card.title}-${card.index}`}
                className={`transition-opacity transition-transform duration-700 [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] ${
                  card.position === "middle"
                    ? "z-20 translate-x-24 scale-105 opacity-100"
                    : "z-10 scale-100 opacity-95"
                }`}
              >
                <Card className="relative h-40 w-[520px] overflow-hidden rounded-2xl border-0 bg-[#1D1D1E] text-white shadow-2xl">
                  {/* Meteors background */}
                  <div className="pointer-events-none absolute inset-0 z-0">
                    <Meteors number={8} />
                  </div>
                  <CardContent className="relative z-10 p-6">
                    <h3 className="mb-3 text-lg font-semibold leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-300">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
