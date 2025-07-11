"use client";
import { motion } from "framer-motion";
import { ArrowUpRightSquare } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { GlowingEffect } from "../services/ui/glowing-effect";
import { Meteors } from "../services/ui/meteor";
import { Lens } from "../services/ui/lens-effect";
import ContactSection from "./contact-section";

const differenceCards = [
  {
    id: 1,
    title: "Focus on Quantifiable Outcomes",
    description:
      "We set success metrics upfront, track progress rigorously, and deliver measurable business impact.",
    size: "medium",
    hasButton: true,
    image: "/assets/services/ai-image1.png",
  },
  {
    id: 2,
    title: "Security & Ethics by Design",
    description:
      "Implement comprehensive security measures to protect your digital assets and ensure compliance.",
    size: "medium",
    hasImage: true,
    hasButton: true,
    image: "/assets/services/ai-image3.png",
  },
  {
    id: 3,
    title: "Elite Expertise",
    description:
      "Our team combines decades of experience across AI, software development, and enterprise architecture.",
    size: "medium",
    hasButton: true,
    image: "/assets/services/ai-image6.png",
  },
  {
    id: 4,
    title: "Deep Visualization",
    description:
      "We bring complex data to life through advanced visualization techniques and immersive experiences.",
    size: "medium",
    hasButton: true,
    image: "/assets/services/ai-image5.png",
  },
  {
    id: 5,
    title: "Proven, Transparent Methodologies",
    description:
      "Our battle-tested processes ensure predictable outcomes, clear communication, and seamless project delivery.",
    size: "medium",
    hasButton: true,
    image: "/assets/services/ai-image7.png",
  },
  {
    id: 6,
    title: "Holistic Digital Partner",
    description:
      "From strategy to implementation, we're your comprehensive technology partner for end-to-end digital transformation.",
    size: "medium",
    hasButton: true,
    image: "/assets/services/ai-image8.png",
  },
];

export default function KlugsysDifference() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040711]">
      <section className="relative overflow-hidden px-6 py-28">
        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-28 flex justify-center gap-8"
          >
            <div className="w-1/2">
              <h2 className="mb-6 bg-gradient-to-r from-[#b5a4b5] to-[#c456f3] bg-clip-text text-4xl font-light text-transparent md:text-5xl">
                The KLUGSYS
                <br />
                Difference
              </h2>
              <div className="grid items-start gap-8 md:grid-cols-2">
                <p className="text-xl leading-relaxed text-gray-300">
                  The KLUGSYS Difference – Comprehensive Expertise, Measurable
                  Impact
                </p>
              </div>
            </div>
            <div className="w-1/2">
              <p className="text-2xl leading-relaxed text-gray-300">
                Why partner with KLUGSYS? Our approach is built on core
                principles that ensure our solutions are not only
                technologically advanced, but also strategically transformative
                for your business.
              </p>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="z-10 mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {differenceCards.map((card, index) => (
              <DifferenceCard key={card.id} card={card} index={index} />
            ))}
          </div>
        </div>
      </section>
      {/* Glowing Circle Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <div className="relative h-[900px] w-[900px]">
          <Image
            src="/assets/home/circle-gradient.png"
            alt="Circle Gradient"
            fill
            className="object-contain opacity-60 blur-2xl"
            priority
          />
        </div>
      </div>
      <div>
        <ContactSection />
      </div>
    </div>
  );
}

function DifferenceCard({ card, index }: { card: any; index: number }) {
  const [isHovering, setIsHovering] = useState(false);

  const sizeClasses = {
    small: "col-span-1 row-span-1 min-h-[200px]",
    medium: "col-span-1 row-span-1 min-h-[240px]",
    large: "col-span-1 md:col-span-2 lg:col-span-1 row-span-2 min-h-[320px]",
  };

  const negativeMargin = card.id === 2 || card.id === 5 ? "-top-20" : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative ${sizeClasses[card.size as keyof typeof sizeClasses]} ${negativeMargin}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="relative h-full overflow-hidden rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-6 backdrop-blur-sm"
      >
        {/* Glowing Effect */}
        <GlowingEffect
          proximity={100}
          spread={30}
          blur={2}
          movementDuration={1.5}
          borderWidth={2}
        />

        {/* Meteors Effect */}
        <Meteors number={6} />

        {/* Full Screen Image on Hover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.8,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 z-20"
        >
          <div className="relative h-full w-full">
            <Image
              src={card.image || "/placeholder.svg"}
              alt={card.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />

            <div className="absolute inset-0 flex items-center justify-center p-8">
              <h3 className="text-center text-xl font-bold text-white md:text-2xl lg:text-3xl">
                {card.title}
              </h3>
            </div>
          </div>
        </motion.div>

        {card.hasImage && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10" />
        )}

        <div className="relative z-10 flex h-full flex-col">
          <motion.div
            animate={{ opacity: isHovering ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="mb-4 text-xl font-semibold leading-tight text-white">
              {card.title}
            </h3>

            {card.description && (
              <p className="mb-6 flex-grow text-sm leading-relaxed text-gray-300">
                {card.description}
              </p>
            )}

            <motion.button
              whileHover={{ x: 5 }}
              className="absolute bottom-[2px] right-[2px] flex gap-2 text-sm font-medium text-white transition-colors duration-300 group-hover:text-white"
            >
              <span>Learn More</span>
              <Image
                src="/assets/home/arrow-upward.svg"
                alt="Arrow Upward"
                width={16}
                height={16}
              />
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-blue-500/0 transition-all duration-500 group-hover:from-purple-500/10 group-hover:to-blue-500/10"
          whileHover={{
            boxShadow: "0 20px 40px rgba(147, 51, 234, 0.2)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
