// components/FadeInOnScroll.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  delay?: number;
}

export default function FadeInOnScroll({ children, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx(
        "transition-all duration-1000 ease-out",
        "transform",
        {
          "opacity-0 translate-y-12": !isVisible,
          "opacity-100 translate-y-0": isVisible,
        },
        delay && `delay-${delay}`
      )}
    >
      {children}
    </div>
  );
}
