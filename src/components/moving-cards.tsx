"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion, useAnimation } from "framer-motion";
import {
  Star,
  Users,
  Heart,
  Rocket,
  Lightbulb,
  Users2Icon,
  ShieldCheck,
  LucideProps,
} from "lucide-react";
import {
  useEffect,
  useCallback,
  RefAttributes,
  ForwardRefExoticComponent,
} from "react";

const coreValues = [
  {
    text: "Under Promise & Over Deliver: Exceed customers' expectations by always giving them MORE than what our business promises",
    icon: Lightbulb,
  },
  {
    text: "Nurture: Transform our employees into a winning workforce",
    icon: Users,
  },
  {
    text: "Inspire: Employees in their efforts to create a successful company – financially, socially & environmentally",
    icon: Heart,
  },
  {
    text: "Value: Continuously improve everything we do to earn customers' enthusiasm",
    icon: Star,
  },
  {
    text: "Ethical: We are Ethical & Transparent to all in everything we do",
    icon: ShieldCheck,
  },
  {
    text: "Strive: Always challenging ourselves to think innovatively",
    icon: Rocket,
  },
  {
    text: "Teamwork: Committed to working together to deliver sustainable growth",
    icon: Users2Icon,
  },
];

interface MovingCardProps {
  items?: {
    text: string;
    icon: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
  }[];
}
export default function CoreValuesCard({
  items = coreValues,
}: MovingCardProps) {
  const controls = useAnimation();

  const startAnimation = useCallback(() => {
    controls.start({
      x: [0, "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 30,
          ease: "linear",
        },
      },
    });
  }, [controls]);

  useEffect(() => {
    startAnimation();
  }, [startAnimation]);

  return (
    <section
      className="relative z-40 w-full py-10 md:py-12"
      aria-labelledby="core-values-header"
    >
      <div className="mx-auto overflow-hidden px-4">
        <h2
          id="core-values-header"
          className="mb-8 text-center text-3xl font-semibold text-gray-800"
        >
          Our Core Values
        </h2>
        <div className="relative bg-transparent pb-1">
          <motion.div className="flex" animate={controls}>
            {[...items, ...items].map((value, index) => (
              <Card
                key={index}
                className="mx-3 flex-shrink-0 shadow-md transition-shadow duration-300 ease-in-out hover:shadow-lg"
              >
                <CardContent className="p-3 sm:p-6">
                  <div className="flex items-center gap-x-2.5 sm:gap-x-4">
                    <div className="rounded-full bg-blue-100 p-3">
                      <value.icon className="size-4 text-blue-600 sm:size-6" />
                    </div>
                    <span className="text-xs font-medium text-gray-800 md:text-base lg:text-lg">
                      {value.text}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
      <div
        className="absolute -z-20 size-96 rounded-full bg-gradient-to-t from-blue-500 via-amber-500 to-pink-500 opacity-20 blur-[100px]"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </section>
  );
}
