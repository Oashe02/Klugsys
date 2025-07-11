"use client";

import { motion } from "framer-motion";
import { Eye, PlusCircle, Zap } from "lucide-react";
import { GlowingEffect } from "../ui/glowing-effect";
import Image from "next/image";
import { BackgroundGradient } from "../ui/background-gradient";
import { Meteors } from "../ui/meteor";
import { Lens } from "../ui/lens-effect";
import { useState } from "react";

export default function ServiceSolution() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="min-h-screen bg-[#131313] p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold leading-tight text-white lg:text-5xl"
            >
              Redefining Reality
              <br />
              Through Virtual
              <br />
              Worlds
            </motion.h1>

            <div className="relative z-0 h-[350px] w-[800px] space-y-6 rounded-2xl border border-gray-700/50 bg-gray-800/40 p-6 backdrop-blur-sm">
              <div className="flex flex-col items-start justify-start gap-12 rounded-2xl">
                <GlowingEffect
                  proximity={100}
                  spread={30}
                  blur={2}
                  movementDuration={1.5}
                  borderWidth={2}
                />
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex w-[600px] items-start gap-4">
                    <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-black">
                      <PlusCircle className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-xl font-semibold text-white">
                        Our Story in Virtual Reality
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-300">
                        From humble beginnings to industry leadership,
                        we&apos;ve been pioneering immersive experiences that
                        bridge the gap between imagination and reality.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex w-[600px] items-start gap-4">
                    <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-black">
                      <PlusCircle className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-xl font-semibold text-white">
                        A Pioneer Era Of Virtual Reality Revolution
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-300">
                        Leading the charge in next-generation VR technology,
                        creating solutions that transform how businesses engage
                        with their audiences.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="space-y-6">
            {/* Large Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="relative ml-20 h-64 w-[400px] overflow-hidden rounded-2xl bg-gray-400 lg:h-80"
            >
              <BackgroundGradient className="relative h-64 w-[400px] overflow-hidden rounded-2xl bg-gray-400 lg:h-80">
                <Image
                  src="/assets/services/ai-image.jpg"
                  alt="Ai Image"
                  fill
                  className="object-cover"
                />
              </BackgroundGradient>
            </motion.div>

            {/* Small Image */}
            <Lens
              zoomFactor={2}
              lensSize={180}
              hovering={isHovering}
              setHovering={setIsHovering}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="relative z-10 ml-60 h-64 w-64 overflow-hidden rounded-2xl"
              >
                <Image
                  src="/assets/services/ai-image4.png"
                  alt="Ai Image"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </Lens>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="relative z-10 h-[500px] w-[500px] overflow-hidden rounded-2xl"
          >
            <Image
              src="/assets/services/ai-image3.png"
              alt="Ai Image"
              fill
              className="object-contain"
            />
          </motion.div>

          {/* Content Right */}
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-3xl font-bold leading-tight text-white lg:text-4xl"
            >
              Leading the Way
              <br />
              in Virtual Reality
              <br />
              Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="leading-relaxed text-gray-300"
            >
              Pioneering the future of immersive technology with cutting-edge VR
              solutions that transform industries. From enterprise training to
              consumer entertainment, we create experiences that push the
              boundaries of what&apos;s possible in virtual environments.
            </motion.p>

            {/* Navigation Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="relative flex items-center justify-start gap-2 pt-4"
            >
              <button
                className="relative flex items-center rounded-full bg-[#23232b] px-6 py-2 pr-2 text-sm font-medium text-white shadow-lg transition-transform duration-200 hover:-translate-y-1 focus:outline-none"
                style={{ boxShadow: "0 2px 16px 0 #6C47FF44" }}
              >
                <span className="mr-4">Explore Services</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6C47FF]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 9H12"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 6L12 9L9 12"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-center py-20">
          <div className="relative flex w-full max-w-5xl flex-col items-center overflow-hidden rounded-2xl border border-[#3a3a4d] bg-[#23232b] p-10 text-center shadow-xl md:p-16">
            <Meteors number={5} />
            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Leading the Way in Virtual Reality Solutions
            </h2>
            <p className="mb-8 max-w-2xl text-gray-300">
              Our cutting-edge VR technology transports you to extraordinary
              places, whether it&apos;s exploring distant galaxies, diving into
              the depths of the ocean, or experiencing heart-pounding adventures
              in fantastical worlds.
            </p>
            <button className="rounded-full bg-[#6C47FF] px-8 py-3 text-base font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-1 focus:outline-none">
              Get Started
            </button>
            {/* Optional: subtle blue border glow */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-blue-500/40"
              style={{ boxShadow: "0 0 24px 0 #6C47FF22" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
