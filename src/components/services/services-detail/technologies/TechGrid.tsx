"use client";

import { TechCard } from "./TechCard";

interface TechGridProps {
  technologies: string[];
}

export function TechGrid({ technologies }: TechGridProps) {
  // Define bento grid pattern for technologies
  const getBentoSize = (index: number): "small" | "medium" | "large" => {
    const pattern = [
      "large",
      "small",
      "small",
      "medium",
      "small",
      "small",
      "medium",
      "small",
      "large",
      "small",
    ];
    return pattern[index % pattern.length] as "small" | "medium" | "large";
  };

  return (
    <div className="grid auto-rows-min grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {technologies.map((tech, index) => (
        <TechCard
          key={index}
          tech={tech}
          index={index}
          size={getBentoSize(index)}
        />
      ))}
    </div>
  );
}
