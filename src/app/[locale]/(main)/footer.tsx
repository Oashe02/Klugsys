"use client";
import { GlowingEffect } from "@/components/services/ui/glowing-effect";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/components/services/service-page";

const columnVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: "easeOut" },
  }),
};

export default function Footer() {
  return (
    <footer className="mx-auto my-8 flex w-full max-w-7xl flex-col items-center overflow-x-hidden px-2 py-8 sm:px-4 md:px-6">
      <div className="relative flex h-auto w-full flex-col gap-8 overflow-hidden rounded-2xl bg-[#1B1D26] px-4 py-8 sm:px-6 md:h-[400px] md:flex-row md:justify-between md:gap-10 md:py-10">
        <GlowingEffect
          proximity={100}
          spread={120}
          blur={4}
          movementDuration={1.5}
          borderWidth={5}
        />
        {/* Logo and description */}
        <motion.div
          className="flex min-w-[140px] flex-1 flex-col items-center md:items-start"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          <div className="mb-4 flex items-center gap-2">
            <Image
              src="/assets/home/logo.png"
              alt="KLUGSYS"
              width={130}
              height={60}
              className="h-auto w-24 md:h-[60px] md:w-[140px]"
            />
          </div>
          <motion.p
            className="mb-6 text-center text-base text-gray-300 md:text-left md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
          >
            We build secure AI agents and full-stack apps that automate complex
            workflows and drive real ROI.
          </motion.p>
          <div className="flex justify-center gap-4 md:justify-start">
            <Link href="#">
              <span className="sr-only">YouTube</span>
              <Image
                src="/assets/home/youtube.png"
                alt="KLUGSYS"
                width={32}
                height={32}
                className="h-8 w-8 md:h-10 md:w-10"
              />
            </Link>
            <Link href="#">
              <span className="sr-only">X</span>
              <Image
                src="/assets/home/twitter.png"
                alt="KLUGSYS"
                width={32}
                height={32}
                className="h-8 w-8 md:h-10 md:w-10"
              />
            </Link>
            <Link href="#">
              <span className="sr-only">LinkedIn</span>
              <Image
                src="/assets/home/linked-in.png"
                alt="KLUGSYS"
                width={32}
                height={32}
                className="h-8 w-8 md:h-10 md:w-10"
              />
            </Link>
          </div>
        </motion.div>

        {/* Useful Links */}
        <motion.div
          className="mt-8 flex min-w-[120px] flex-1 flex-col items-center md:mt-0 md:items-start"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          <h3 className="mb-4 font-semibold text-white">Useful Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <motion.li whileHover={{ y: -4 }} key="home">
              <Link href="/">Home</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="about-us">
              <Link href="/about-us">About us</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="careers">
              <Link href="/careers">Careers</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="contact-us">
              <Link href="/contact-us">Contact us</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="blog">
              <Link href="/blog">Blog</Link>
            </motion.li>
          </ul>
        </motion.div>

        {/* Company */}
        <motion.div
          className="mt-8 flex min-w-[120px] flex-1 flex-col items-center md:mt-0 md:items-start"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
        >
          <h3 className="mb-4 font-semibold text-white">Company</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <motion.li whileHover={{ y: -4 }} key="resources">
              <Link href="/resources">Resources</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="core-capabilities">
              <Link href="/core-capabilities">Core Capabilities</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="key-services">
              <Link href="/key-services">Key Services</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="difference">
              <Link href="/difference">KLUGSYS Difference</Link>
            </motion.li>
            <motion.li whileHover={{ y: -4 }} key="case-studies">
              <Link href="/case-studies">Case Studies</Link>
            </motion.li>
          </ul>
        </motion.div>

        {/* Our Services */}
        <motion.div
          className="mt-8 flex min-w-[150px] flex-1 flex-col items-center md:mt-0 md:items-start"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
        >
          <h3 className="mb-4 font-semibold text-white">Our Services</h3>
          <ul className="space-y-2 text-xs text-gray-300">
            {services.map((service, idx) => (
              <motion.li
                key={service.slug}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4 }}
                transition={{ delay: 0.1 * idx, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact/Questions */}
        <motion.div
          className="mt-8 flex min-w-[200px] flex-1 flex-col items-center md:mt-0 md:items-start"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={4}
        >
          <h3 className="mb-4 font-semibold text-white">
            Do you have any questions?
          </h3>
          <p className="mb-4 text-sm text-gray-300">
            Feel free to send us your questions or request a free consultation.
          </p>
          <form className="mx-auto flex w-full max-w-xs flex-col gap-2 md:mx-0">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="rounded border border-gray-600 bg-transparent px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="mt-4 w-[140px] rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1B1D26] hover:bg-gray-200"
            >
              Get Started
            </button>
          </form>
        </motion.div>
      </div>
    </footer>
  );
}
