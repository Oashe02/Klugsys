"use client";
import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion"; // Added useTransform
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Lens } from "../services/ui/lens-effect";

const content = [
  {
    title: "Instant Q&A and Guidance",
    description:
      'Hayy.AI can answer questions about KLUGSYS services (AI agents, MVP development, blockchain, VR, etc.) and guide visitors to relevant information using natural language. Instead of searching through pages, users can simply ask, "What does KLUGSYS do?" and receive an immediate, spoken explanation. This hands-free, voice-driven assistance makes the site more accessible and user-friendly.',
    number: "01",
    label: "Hayy.AI",
    content: (
      <Image
        src="/assets/services/ai-image.jpg"
        alt="AI Assistant"
        fill
        className="h-full w-full rounded-xl object-cover"
      />
    ),
  },
  {
    title: "Interactive Voice Experience",
    description:
      "Transform your website interaction with natural voice commands and responses. Our AI assistant provides seamless communication that feels intuitive and engaging for every visitor.",
    number: "02",
    label: "Voice Tech",
    content: (
      <Image
        src="/assets/services/ai-image6.png"
        alt="AI Brain"
        fill
        className="h-full w-full rounded-xl object-cover"
      />
    ),
  },
  {
    title: "Smart Navigation Assistant",
    description:
      "Let users navigate your site effortlessly through voice commands. The AI understands context and can guide visitors to exactly what they're looking for without complex menus.",
    number: "03",
    label: "Navigation",
    content: (
      <Image
        src="/assets/services/ai-image3.png"
        alt="Developer"
        fill
        className="h-full w-full rounded-xl object-cover"
      />
    ),
  },
  {
    title: "24/7 Availability",
    description:
      "Your AI voice assistant never sleeps. Provide round-the-clock support and information to visitors across all time zones, ensuring no opportunity is missed.",
    number: "04",
    label: "Always On",
    content: (
      <Image
        src="/assets/services/ai-image4.png"
        alt="Robot Assistant"
        fill
        className="h-full w-full rounded-xl object-cover"
      />
    ),
  },
];

export const AIVoiceAssistant = () => {
  const [activeCard, setActiveCard] = React.useState(0);
  const ref = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumbTop, setThumbTop] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end start"],
  });
  
  // Transform values for blur positions based on scroll progress
  const purpleBlurPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "270%"] // Move from top-left (0%) to bottom-left (270%)
  );
  
  const blueBlurPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ["90%", "360%"] // Move from bottom-right (90%) to top-right (360%)
  );

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return;
      const scrollTop = scrollRef.current.scrollTop;
      const offsets = sectionRefs.current.map((ref) => {
        if (!ref) return Infinity;
        return Math.abs(ref.offsetTop - scrollTop);
      });
      const minOffset = Math.min(...offsets);
      const newActive = offsets.findIndex((o) => o === minOffset);
      setActiveCard(newActive);
    };
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      setContainerHeight(contentRef.current.scrollHeight);
    }
  }, []);

  // Custom scrollbar logic - FIXED POSITIONING
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    
    // If we're viewing the first card, force the thumb to the top
    if (activeCard === 0) {
      setThumbTop(0); // Set to exactly at the top
    }
    // If we're viewing the last card, force the thumb to the bottom
    else if (activeCard === content.length - 1) {
      setThumbTop(el.clientHeight - 30); // Thumb at bottom with correct offset
    } 
    // For middle cards, calculate position normally
    else {
      const scrollRatio = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setThumbTop(scrollRatio * (el.clientHeight - 30));
    }
  };

  // Scroll to appropriate position when activeCard changes
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    
    // For the last card, force scroll to bottom
    if (activeCard === content.length - 1) {
      // Short timeout to ensure the DOM has updated
      setTimeout(() => {
        if (sectionRefs.current[activeCard]) {
          sectionRefs.current[activeCard]?.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
          // Force handleScroll to update thumb after scrolling
          handleScroll();
        }
      }, 50);
    }
  }, [activeCard]);

  // Allow scroll to escape the box when at top or bottom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    const atTop = el.scrollTop === 0;
    const atBottom = el.scrollHeight - el.scrollTop === el.clientHeight;
    if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
      e.preventDefault();
      window.scrollBy({ top: e.deltaY, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    handleScroll(); // Call this immediately
    return () => el.removeEventListener("scroll", handleScroll);
  }, [activeCard]); // Add activeCard as dependency so thumb updates when card changes

  // Add this new useEffect to ensure button visibility on initial load
  const [, forceRender] = useState({});
  const forceUpdate = () => forceRender({});

  useEffect(() => {
    // Short timeout to ensure DOM elements are rendered and refs are populated
    const timer = setTimeout(() => {
      // Force set the active card to ensure button visibility
      setActiveCard(0);
      // Force handle scroll to update UI state
      handleScroll();
      
      // Force a re-render after setting the active card
      // This will ensure the button visibility logic runs
      forceUpdate();
    }, 300); // Increased from 100ms to 300ms for better reliability
    
    return () => clearTimeout(timer);
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="min-h-screen bg-[#040711] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="mb-16 text-start">
          <h1 className="mb-8 bg-gradient-to-r from-[#767376] to-[#c456f3] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Meet Hayy.AI – Your AI Voice Assistant
          </h1>
          <p className="max-w-4xl text-start text-lg leading-relaxed text-slate-300">
            As part of our innovative approach, the KLUGSYS website features
            Hayy.AI, a conversational AI voice assistant available on our Home
            and Contact pages. Hayy.AI engages visitors through natural spoken
            dialogue, providing an interactive way to learn about our offerings
            and connect with us.
          </p>
        </div>

        <div
          className="relative rounded-2xl p-[2px]"
          style={{ background: "#1D1D1D" }}
        >
          {/* Purple blur element - starts at top-left */}
          <motion.div 
            className="absolute w-64 h-64 rounded-full opacity-30 blur-3xl bg-purple-600 z-0"
            style={{
              top: "-5%",
              left: "-5%",
              rotate: useTransform(scrollYProgress, [0, 1], ["0deg", "270deg"]),
              x: useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "50%", "100%"]),
              y: useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "100%", "0%"]),
            }}
          />
          
          {/* Blue blur element - starts at bottom-right */}
          <motion.div 
            className="absolute w-64 h-64 rounded-full opacity-30 blur-3xl bg-blue-600 z-0"
            style={{
              bottom: "-5%",
              right: "-5%",
              rotate: useTransform(scrollYProgress, [0, 1], ["0deg", "270deg"]),
              x: useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-50%", "-100%"]),
              y: useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-100%", "0%"]),
            }}
          />
          
          <motion.div
            className="relative flex h-[30rem] justify-center space-x-10 rounded-2xl p-10"
            ref={ref}
          >
            <div className="absolute left-0 top-0 z-10 flex h-full w-8 flex-col items-center">
              <span className="mt-2 text-xs text-blue-400">01</span>
              <div className="relative my-2 w-2 flex-1 rounded-full bg-gradient-to-b from-gray-300 to-gray-700">
                <div
                  className="absolute left-0 h-12 w-2 rounded-full bg-gradient-to-b from-white to-gray-400 shadow"
                  style={{ top: thumbTop }}
                />
              </div>
              <span className="mb-2 text-xs text-blue-400">04</span>
            </div>
            {/* Scrollable Content */}
            <div
              ref={scrollRef}
              className="hide-scrollbar ml-8 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-auto"
              style={{ height: "100%" }}
              onWheel={handleWheel}
            >
              <div
                className="div relative flex items-start px-4"
                style={{ minHeight: "100%" }}
              >
                <div ref={contentRef} className="max-w-2xl">
                  {content.map((item, index) => (
                    <div
                      key={item.title + index}
                      className="my-20 snap-center"
                      ref={(el) => {
                        sectionRefs.current[index] = el;
                      }}
                      style={{
                        opacity: activeCard === index ? 1 : 0.3,
                        transition: "opacity 0.3s",
                      }}
                    >
                      {/* Number and Label */}
                      <div className="mb-4 flex items-center gap-4">
                        <span className="text-2xl font-bold text-cyan-400">
                          {item.number}
                        </span>
                        <span className="text-sm font-medium text-cyan-400">
                          {item.label}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="mb-4 text-5xl w-[80%] font-bold text-slate-100">
                        {item.title}
                      </h2>

                      {/* Description */}
                      <p className="mb-6 mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      {/* View More Button with guaranteed visibility for first card */}
                      {(activeCard === index || index === 0) && (
                        <motion.div
                          initial={{ opacity: 1 }} 
                          animate={{ opacity: 1 }}
                          className="opacity-100"
                        >
                          <button
                            className="rounded-full border border-slate-200 bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100"
                          >
                            View More
                          </button>
                        </motion.div>
                      )}
                    </div>
                  ))}

                  {/* Smaller bottom padding */}
                  <div className="pb-[20vh]" />
                </div>
              </div>
            </div>
            {/* Sticky Image Container */}
            <Lens
              zoomFactor={2}
              lensSize={180}
              hovering={isHovering}
              setHovering={setIsHovering}
            >
              <div
                className={cn(
                  "sticky top-0 mt-12 hidden h-72 w-[420px] flex-col items-center justify-center overflow-hidden rounded-xl bg-white lg:flex",
                )}
              >
                <motion.div
                  key={activeCard}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {content[activeCard]?.content ?? null}
                </motion.div>
              </div>
            </Lens>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
