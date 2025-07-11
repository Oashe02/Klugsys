"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Check, ArrowRight, CheckIcon } from "lucide-react";
import Image from "next/image";
import { GlowingEffect } from "../services/ui/glowing-effect";

const features = [
  "Custom AI Architectures",
  "Conversational Intelligence",
  "Vision-Driven AI Systems",
  "Conversational Intelligence",
  "Virtual & Augmented Experiences",
  "Predictive Decision Engines",
  "Secure Full-Stack Infrastructure",
  "Ethical, Efficient AI Deployment",
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    address: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="relative px-6 py-20">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="mb-6 bg-gradient-to-r from-[#b5a4b5] to-[#c456f3] bg-clip-text text-4xl font-light leading-tight text-transparent md:text-5xl">
                Ready to Accelerate
                <br />
                Your Digital
                <br />
                <span className="font-medium">Transformation?</span>
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-300">
                Connect directly with our founders to explore the future of
                intelligent operations and comprehensive digital solutions for
                your business.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-5 w-5 items-center justify-center text-white">
                    <CheckIcon className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-sm text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl border border-[#3a3a4d] bg-gradient-to-br from-[#181c2a]/80 to-[#23243a]/80 p-8 shadow-xl backdrop-blur-md">
              <h3 className="mb-8 text-2xl font-semibold text-white">
                Contact Us
              </h3>
              {/* Glowing Effect */}
              <GlowingEffect
                proximity={100}
                spread={30}
                blur={2}
                movementDuration={1.5}
                borderWidth={2}
              />
              <form onSubmit={handleSubmit}>
                <div className="mb-6 flex gap-4">
                  <div className="w-1/2">
                    <label className="mb-2 block text-sm text-gray-300">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full rounded-md border border-[#444] bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div className="w-1/2">
                    <label className="mb-2 block text-sm text-gray-300">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      className="w-full rounded-md border border-[#444] bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="mb-2 block text-sm text-gray-300">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-[#444] bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                    placeholder="john@company.com"
                  />
                </div>
                <div className="mb-8">
                  <label className="mb-2 block text-sm text-gray-300">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-[#444] bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                    placeholder="123 Chicago..."
                  />
                </div>

                <div className="flex justify-start">
                  <button
                    type="submit"
                    className="rounded-full bg-gray-100 px-8 py-3 text-base font-semibold text-[#23243a] shadow transition hover:bg-gray-100/80"
                  >
                    Schedule Your Strategic Consultation
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
