"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { WobbleCard } from "./wobble-card";
import { CardContainer, CardBody, CardItem } from "./3d-card";
import {
  Brain,
  Shield,
  MessageSquare,
  Target,
  Code,
  Blocks,
  HeadsetIcon as VrHeadset,
  Rocket,
  ArrowRight,
  Sparkles,
  Zap,
  Star,
  TrendingUp,
} from "lucide-react";
import Service3DCard from "./service3dcard";
import Link from "next/link";
import HeroSection from "../homepage/heroSection";

export const services = [
  {
    icon: Brain,
    title: "Custom AI Agent Development",
    slug: "custom-ai-agent-development",
    description:
      "Designing and building bespoke autonomous AI agents capable of reasoning, planning, and executing multi-step tasks across systems.",
    useCase:
      "Ideal for optimizing complex workflows and decision-making through intelligent automation.",
    gradient: "from-blue-500/20 to-purple-500/20",
    color: "#1E92FF",
    image: "/assets/services/ai-image.jpg",
    size: "large", // Featured card
  },
  {
    icon: Shield,
    title: "Secure, Self-Hosted AI & Hybrid Solutions",
    slug: "secure-self-hosted-ai",
    description:
      "Deploying AI on your own infrastructure or via hybrid cloud, so you maintain full control over data and models.",
    useCase:
      "Ensures data sovereignty, compliance, and security for sensitive and regulated environments.",
    gradient: "from-purple-500/20 to-pink-500/20",
    color: "#C30EFF",
    image: "/assets/services/ai-image1.png",
    size: "medium",
  },
  {
    icon: MessageSquare,
    title: "Generative AI & LLM Integration",
    slug: "generative-ai-llm-integration",
    description:
      "Infusing your solutions with advanced large language models (GPT, Claude, etc.) and generative AI capabilities.",
    useCase:
      "Enables human-like understanding, content generation, and enhanced conversational interfaces in your applications.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    color: "#1E92FF",
    image: "/assets/services/ai-image2.png",
    size: "small",
  },
  {
    icon: Target,
    title: "AI Strategy & Consulting",
    slug: "ai-strategy-consulting",
    description:
      "Strategic guidance to define your AI roadmap and digital transformation strategy.",
    useCase:
      "We help identify high-impact use cases, govern AI ethics, and chart a phased implementation path that maximizes ROI.",
    gradient: "from-purple-500/20 to-blue-500/20",
    color: "#C30EFF",
    image: "/assets/services/ai-image3.png",
    size: "small",
  },
  {
    icon: Code,
    title: "Full Stack Development & Custom Software",
    slug: "full-stack-development",
    description:
      "End-to-end development of scalable web, mobile, and enterprise software tailored to your needs.",
    useCase:
      "Modern front-end, back-end, and cloud architecture to deliver robust, user-centric applications that drive efficiency.",
    gradient: "from-cyan-500/20 to-blue-500/20",
    color: "#1E92FF",
    image: "/assets/services/ai-image4.png",
    size: "medium",
  },
  {
    icon: Blocks,
    title: "Blockchain & DLT Solutions",
    slug: "blockchain-dlt-solutions",
    description:
      "Development of secure, transparent blockchain and distributed ledger applications.",
    useCase:
      "Use cases include supply chain traceability, secure data exchange, tokenized assets, and smart contracts to build trust and efficiency.",
    gradient: "from-purple-500/20 to-pink-500/20",
    color: "#C30EFF",
    image: "/assets/services/ai-image5.png",
    size: "small",
  },
  {
    icon: VrHeadset,
    title: "Virtual Reality & Augmented Reality Experiences",
    slug: "vr-ar-experiences",
    description: "Creation of immersive VR/AR solutions.",
    useCase:
      "From virtual training simulators to augmented reality marketing tools, we help you engage users with next-generation interactive experiences.",
    gradient: "from-pink-500/20 to-purple-500/20",
    color: "#C30EFF",
    image: "/assets/services/ai-image6.png",
    size: "small",
  },
  {
    icon: Rocket,
    title: "MVP Development & Rapid Prototyping",
    slug: "mvp-development",
    description: "Lean startup prototyping to bring ideas to life quickly.",
    useCase:
      "We build investor-ready MVPs with core features for validation, so you can gather feedback, iterate fast, and accelerate time-to-market with scalable foundations.",
    gradient: "from-blue-500/20 to-purple-500/20",
    color: "#1E92FF",
    image: "/assets/services/ai-image8.png",
    size: "small",
  },
];

function FeaturedWobbleCard({ service }: { service: (typeof services)[0] }) {
  return (
    <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-gradient-to-br from-white/95 to-gray-50/80 shadow-xl border border-gray-200/80 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px]">
      <div className="grid h-full grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="order-2 px-2 sm:px-4 lg:order-1">
          <motion.div
            className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg sm:mb-6 sm:h-20 sm:w-20"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <service.icon className="h-8 w-8 text-gray-700 sm:h-10 sm:w-10" />
          </motion.div>
          <h2 className="mb-3 text-balance text-left text-xl font-semibold tracking-[-0.015em] text-gray-800 sm:mb-4 sm:text-2xl lg:text-3xl">
            {service.title}
          </h2>
          <p className="mb-4 text-left text-sm leading-relaxed text-gray-600 sm:mb-6 sm:text-base">
            {service.description}
          </p>
          <div className="mb-4 flex items-center gap-2 sm:mb-6">
            <Star className="h-4 w-4 text-[#1E92FF] sm:h-5 sm:w-5" />
            <span className="text-xs text-gray-500 sm:text-sm">
              Enterprise-grade AI solutions
            </span>
          </div>
          <Link href={service.slug}>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(30, 146, 255, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 flex h-10 items-center gap-2 rounded-xl border-2 border-purple-500 bg-transparent px-4 text-sm font-medium text-purple-600 transition-all duration-300 hover:bg-purple-500 hover:text-white sm:h-12 sm:gap-4 sm:px-8 sm:text-base"
              style={{
                transform: "translateZ(0)",
                willChange: "transform",
              }}
              onMouseEnter={(e) => {
                e.stopPropagation();
              }}
            >
              Learn More
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
              </motion.div>
            </motion.button>
          </Link>
        </div>
        <motion.div
          className="relative order-1 lg:order-2"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <img
            src={service.image || "/placeholder.svg"}
            alt={service.title}
            className="h-48 w-full rounded-2xl object-cover shadow-2xl sm:h-56 lg:h-64"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#1E92FF]/10 to-transparent" />
        </motion.div>
      </div>
    </WobbleCard>
  );
}

const ServicePage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(heroProgress, [0, 1], [0, -100]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.95]);

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.5, 0.2, 0],
  );

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <div ref={containerRef} className="overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-0"
          style={{ y: backgroundY, opacity: backgroundOpacity }}
        >
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#1E92FF]/5 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-[#C30EFF]/5 blur-3xl sm:h-96 sm:w-96" />
          <div className="bg-[#1E92FF]/3 absolute left-1/2 top-1/2 h-48 w-48 rounded-full blur-2xl sm:h-64 sm:w-64" />
        </motion.div>

        <motion.section
          ref={heroRef}
          className="relative z-10 flex h-72 items-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        >
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="text-center sm:text-left"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                className="mb-6 inline-flex items-center gap-3 sm:mb-8"
              >
                <Badge
                  variant="outline"
                  className="border-[#1E92FF]/30 bg-[#1E92FF]/10 px-3 py-1 text-xs text-[#1E92FF] sm:px-4 sm:py-2 sm:text-sm"
                >
                  Our Services
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100,
                }}
                className="mb-6 bg-gradient-to-r from-[#2D2D2D] to-[#b33ae7] bg-clip-text text-center text-3xl font-bold leading-tight text-transparent sm:mb-8 sm:text-left sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
              >
                Our Core Capabilities
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-6 text-center text-lg font-medium text-gray-600 sm:mb-8 sm:text-left sm:text-xl lg:text-2xl"
              >
                Driving Your Enterprise&apos;s Digital Transformation
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="max-w-5xl text-center sm:text-left"
              >
                <p className="text-base leading-relaxed text-gray-500 sm:text-lg lg:text-xl">
                  At KLUGSYS, we don&apos;t just build technology; we engineer
                  integrated solutions that fundamentally reshape business
                  operations and create new opportunities. Our comprehensive
                  suite of services covers the entire lifecycle of digital
                  innovation – from strategic inception to secure, scalable
                  deployment and continuous optimization.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Featured Service - Full Width Wobble Card */}
        <section className="relative z-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8 text-center sm:mb-12 sm:text-left lg:mb-16"
            >
              <h2 className="mb-4 text-2xl font-bold text-gray-800 sm:mb-6 sm:text-3xl lg:text-4xl xl:text-5xl">
                Featured Capability
              </h2>
              <p className="text-lg text-gray-500 sm:text-xl">
                Our flagship AI agent development service
              </p>
            </motion.div>

            <FeaturedWobbleCard service={services[0]} />
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="relative z-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              className="mb-12 text-center sm:mb-16 sm:text-left lg:mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-2xl font-bold text-gray-800 sm:mb-6 sm:text-3xl lg:text-4xl xl:text-5xl">
                Our Key Services Include:
              </h2>
              <p className="text-lg text-gray-500 sm:text-xl">
                Each service area is tailored to your unique challenges with an
                integrated approach
              </p>
            </motion.div>

            {/* Bento Grid Layout */}
            <div className="grid auto-rows-min grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {services.slice(1).map((service, index) => (
                <Service3DCard
                  key={service.title}
                  service={service}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicePage;
