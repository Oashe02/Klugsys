"use client";

import { FeatureCard } from "./feature-card";

interface FeatureGridProps {
  features: Array<{
    title: string;
    description: string;
  }>;
}

export function FeatureGrid({ features }: FeatureGridProps) {
  // Define bento grid pattern - mix of different sizes for visual hierarchy
  const getBentoSize = (index: number): "small" | "medium" | "large" => {
    const pattern = [
      "medium",
      "small",
      "medium",
      "small",
      "small",
      "medium",
      "small",
      "small",
      "small",
      "medium",
    ];
    return pattern[index % pattern.length] as "small" | "medium" | "large";
  };

  return (
    <div className="grid auto-rows-min grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          feature={feature}
          index={index}
          size={getBentoSize(index)}
        />
      ))}
    </div>
  );
}
