"use client";

import { motion } from "framer-motion";
import { Sparkles, Cpu, Database, Globe } from "lucide-react";
import { TechGrid } from "./technologies/TechGrid";

interface ServiceTechnologiesProps {
  technologies: string[];
}

export function ServiceTechnologies({
  technologies,
}: ServiceTechnologiesProps) {
  return (
    <section className="relative overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-8">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 rounded-full bg-green-500/5 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <Sparkles className="h-8 w-8 text-blue-400" />
            </motion.div>
            <div className="rounded-full border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-4 py-2">
              <span className="text-sm font-medium text-blue-300">
                Tech Arsenal
              </span>
            </div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <Cpu className="h-6 w-6 text-purple-400" />
            </motion.div>
          </motion.div>

          <motion.h2
            className="mb-6 text-4xl font-bold text-white md:text-5xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Technologies We{" "}
            <motion.span
              className="inline-block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Master
            </motion.span>
          </motion.h2>

          <motion.p
            className="mx-auto max-w-3xl text-xl text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Cutting-edge tools and frameworks that power innovative solutions
            and deliver exceptional results for enterprise clients
          </motion.p>
        </motion.div>

        <TechGrid technologies={technologies} />

        {/* Technology Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <motion.div
              className="group rounded-3xl border border-gray-700/50 bg-gradient-to-br from-gray-900/90 to-gray-800/50 p-8 text-center backdrop-blur-sm transition-colors duration-300 hover:border-blue-500/30"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-transform duration-300 group-hover:scale-110">
                <Globe className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
                Frontend
              </h3>
              <p className="text-sm text-gray-400">Modern UI/UX frameworks</p>
            </motion.div>

            <motion.div
              className="group rounded-3xl border border-gray-700/50 bg-gradient-to-br from-gray-900/90 to-gray-800/50 p-8 text-center backdrop-blur-sm transition-colors duration-300 hover:border-purple-500/30"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-pink-500/20 transition-transform duration-300 group-hover:scale-110">
                <Database className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
                Backend
              </h3>
              <p className="text-sm text-gray-400">Scalable server solutions</p>
            </motion.div>

            <motion.div
              className="group rounded-3xl border border-gray-700/50 bg-gradient-to-br from-gray-900/90 to-gray-800/50 p-8 text-center backdrop-blur-sm transition-colors duration-300 hover:border-green-500/30"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/20 to-emerald-500/20 transition-transform duration-300 group-hover:scale-110">
                <Cpu className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white transition-colors duration-300 group-hover:text-green-300">
                AI & Data
              </h3>
              <p className="text-sm text-gray-400">Machine learning tools</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Technology Expertise Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="mb-8 text-2xl font-bold text-white">
            Our Technology Evolution
          </h3>
          <div className="flex flex-col items-center justify-center gap-8 md:flex-row">
            <motion.div
              className="flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                <span className="font-bold text-blue-400">5+</span>
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">Years Experience</p>
                <p className="text-sm text-gray-400">Per technology</p>
              </div>
            </motion.div>

            <div className="hidden h-0.5 w-16 bg-gradient-to-r from-blue-500/30 to-purple-500/30 md:block"></div>

            <motion.div
              className="flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-purple-600/20">
                <span className="font-bold text-purple-400">100+</span>
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">Projects Delivered</p>
                <p className="text-sm text-gray-400">
                  Using these technologies
                </p>
              </div>
            </motion.div>

            <div className="hidden h-0.5 w-16 bg-gradient-to-r from-purple-500/30 to-green-500/30 md:block"></div>

            <motion.div
              className="flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-green-500/30 bg-gradient-to-br from-green-500/20 to-green-600/20">
                <span className="font-bold text-green-400">24/7</span>
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">Continuous Learning</p>
                <p className="text-sm text-gray-400">Staying updated</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
