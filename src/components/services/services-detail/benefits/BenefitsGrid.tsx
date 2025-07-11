"use client";

import { BenefitCard } from "./BenefitsCard";

interface BenefitGridProps {
  benefits: string[];
}

export function BenefitGrid({ benefits }: BenefitGridProps) {
  // Define bento grid pattern for benefits
  const getBentoSize = (index: number): "small" | "medium" | "large" => {
    const pattern = [
      "medium",
      "small",
      "small",
      "small",
      "small",
      "medium",
      "small",
      "small",
      "large",
      "medium",
    ];
    return pattern[index % pattern.length] as "small" | "medium" | "large";
  };

  return (
    <div className="grid auto-rows-min grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {benefits.map((benefit, index) => (
        <BenefitCard
          key={index}
          benefit={benefit}
          index={index}
          size={getBentoSize(index)}
        />
      ))}
    </div>
  );
}
