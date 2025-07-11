"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Capability {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  slug: string;
}

const capabilities: Capability[] = [
  {
    id: 1,
    title: "Custom AI Agent Development",
    shortDescription:
      "Designing and building bespoke autonomous AI agents for unique operational...",
    fullDescription:
      "Designing and building bespoke autonomous AI agents capable of reasoning, planning, and executing multi-step tasks across systems. We create intelligent systems that can adapt, learn, and optimize workflows automatically, providing unprecedented operational efficiency and decision-making capabilities for enterprise environments.",
    image: "/assets/services/ai-image1.png",
    slug: "/services/custom-ai-agent-development",
  },
  {
    id: 2,
    title: "Generative AI & LLM Integration",
    shortDescription:
      "Integrate state-of-the-art large language models and Generative AI into existing applications with advanced reasoning, content-generation capabilities.",
    fullDescription:
      "Integrate state-of-the-art large language models and Generative AI into existing applications with advanced reasoning, content-generation capabilities. Transform your business processes with intelligent automation, natural language understanding, and creative content generation that enhances user experiences and operational efficiency.",
    image: "/assets/services/ai-image2.png",
    slug: "/services/generative-ai-llm-integration",
  },
  {
    id: 3,
    title: "Full Stack Development & Enterprise Software",
    shortDescription:
      "Comprehensive development of scalable web, mobile, and custom enterprise solutions.",
    fullDescription:
      "Comprehensive development of scalable web, mobile, and custom enterprise solutions with modern front-end, back-end, and cloud architecture. We deliver robust, user-centric applications that drive efficiency, enhance user experience, and provide the foundation for digital transformation across your organization.",
    image: "/assets/services/ai-image8.png",
    slug: "/services/full-stack-development",
  },
  {
    id: 4,
    title: "Blockchain & Distributed Ledger Solutions",
    shortDescription:
      "Design and implement secure, transparent blockchain and immutable transactions.",
    fullDescription:
      "Design and implement secure, transparent blockchain and distributed ledger applications for supply chain, smart contracts, and immutable transactions. Build trust and efficiency through decentralized systems that provide transparency, security, and automated execution of business logic.",
    image: "/assets/services/ai-image5.png",
    slug: "/services/blockchain-dlt-solutions",
  },
  {
    id: 5,
    title: "Virtual Reality (VR) & Augmented Reality (AR) Experiences",
    shortDescription:
      "Craft immersive digital experiences for training, simulation, marketing, and more.",
    fullDescription:
      "Craft immersive digital experiences for training, simulation, marketing, and more with cutting-edge VR/AR technology. Create engaging, interactive environments that enhance learning, improve training outcomes, and provide innovative ways to showcase products and services.",
    image: "/assets/services/ai-image6.png",
    slug: "/services/vr-ar-experiences",
  },
  {
    id: 6,
    title: "Strategic Consulting & Services Engineering",
    shortDescription:
      "Provide expert guidance from initial ideation to advanced architectural design.",
    fullDescription:
      "Provide expert guidance from initial ideation to advanced architectural design to deliver scalable and innovative solutions. Our strategic approach ensures that technology investments align with business objectives, maximize ROI, and create sustainable competitive advantages.",
    image: "/assets/services/ai-image7.png",
    slug: "/services/ai-strategy-consulting",
  },
];

export default function CoreCapabilitiesSection() {
  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="mb-6 bg-gradient-to-r from-[#4f394f] to-[#c456f3] bg-clip-text text-4xl font-light text-transparent md:text-5xl">
            Our Core Capabilities
          </h2>
          <p className="max-w-2xl text-lg text-gray-600">
            The Future of Enterprise Technology is Here. Our Comprehensive
            Capabilities – Solutions Tailored for Tomorrow&apos;s Enterprise
          </p>
        </motion.div>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex h-[520px] w-[1200px] items-center justify-center"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <div className="relative h-full w-full">
            <Image
              src="/assets/home/curved-gradient.png"
              alt="Half Gradient Png"
              fill
              className="object-cover"
            />
          </div>
        </div>
        {/* Capabilities Grid */}
        <div className="relative z-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <CapabilityCard
                key={capability.id}
                capability={capability}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({
  capability,
  index,
}: {
  capability: Capability;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative h-80 cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section - Top Half */}
      <div className="absolute inset-0 top-0 h-1/2 w-full">
        <Image
          src={capability.image || "/placeholder.svg"}
          alt={capability.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Purple Text Section - Animated */}
      <motion.div
        className="absolute inset-x-0 bottom-0 p-6 text-white"
        style={{ backgroundColor: "#8743B6" }}
        animate={{
          height: isHovered ? "100%" : "50%",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <div className="flex h-full flex-col">
          {/* Title - Always visible */}
          <h3 className="mb-3 text-lg font-semibold leading-tight">
            {capability.title}
          </h3>

          {/* Content Container */}
          <div className="relative flex-1">
            {/* Short Description - Default state */}
            <motion.div
              className="absolute inset-0"
              animate={{
                opacity: isHovered ? 0 : 1,
              }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm leading-relaxed text-white/90">
                {capability.shortDescription}
              </p>
            </motion.div>

            {/* Full Description - Hover state */}
            <motion.div
              className="absolute inset-0"
              animate={{
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.3, delay: isHovered ? 0.2 : 0 }}
            >
              <p className="mb-6 text-sm leading-relaxed text-white/90">
                {capability.fullDescription}
              </p>

              {/* Learn More Button */}
              <Link href={capability.slug}>
                <motion.button
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10"
                  animate={{
                    y: isHovered ? 0 : 20,
                  }}
                  transition={{ duration: 0.3, delay: isHovered ? 0.3 : 0 }}
                >
                  Learn More →
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Border */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-gray-200" />
    </motion.div>
  );
}
