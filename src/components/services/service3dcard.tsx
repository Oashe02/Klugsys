"use client";
import React from "react";
import { motion } from "framer-motion";
import { CardContainer, CardBody, CardItem } from "./3d-card";
import { HeadsetIcon as VrHeadset, ArrowRight } from "lucide-react";
import { services } from "./service-page";
import Link from "next/link";

const Service3DCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const sizeClasses = {
    small: "col-span-1 row-span-1 min-h-[350px] sm:min-h-[400px]",
    medium:
      "col-span-1 sm:col-span-2 lg:col-span-2 row-span-1 min-h-[400px] sm:min-h-[450px]",
    large:
      "col-span-1 sm:col-span-2 lg:col-span-3 row-span-1 lg:row-span-2 min-h-[450px] lg:min-h-[500px]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`w-full ${sizeClasses[service.size as keyof typeof sizeClasses]}`}
    >
      <CardContainer className="inter-var h-full w-full">
        <Link href={service.slug}>
          <CardBody className="group/card relative h-full w-full rounded-xl border border-gray-200/80 bg-gradient-to-br from-white/95 to-gray-50/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl sm:p-6">
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${service.color}08, transparent 70%)`,
              }}
            />

            {/* Service Image */}
            <CardItem translateZ="50" className="mb-3 w-full sm:mb-4">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-24 w-full object-cover transition-transform duration-300 group-hover/card:scale-105 sm:h-32"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </CardItem>

            {/* Icon with 3D effect */}
            <CardItem
              translateZ="60"
              className={`h-10 w-10 rounded-xl bg-gradient-to-br sm:h-12 sm:w-12 ${service.gradient} relative mb-3 flex items-center justify-center overflow-hidden shadow-md sm:mb-4`}
            >
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: `radial-gradient(circle, ${service.color}20, transparent 70%)`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <service.icon className="relative z-10 h-5 w-5 text-gray-700 sm:h-6 sm:w-6" />
            </CardItem>

            {/* Title with 3D effect */}
            <CardItem
              translateZ="70"
              className="mb-2 text-lg font-bold leading-tight text-gray-800 transition-colors duration-300 group-hover/card:text-[#1E92FF] sm:mb-3 sm:text-xl"
            >
              {service.title}
            </CardItem>

            {/* Description */}
            <CardItem
              as="p"
              translateZ="40"
              className="mb-3 text-sm leading-relaxed text-gray-600 sm:mb-4"
            >
              {service.description}
            </CardItem>

            {/* Use case box with 3D effect */}
            <CardItem
              translateZ="30"
              className="mb-3 rounded-lg border border-[#1E92FF]/20 bg-gradient-to-r from-[#1E92FF]/5 to-[#C30EFF]/5 p-3 sm:mb-4"
            >
              <p className="text-xs italic text-gray-500">{service.useCase}</p>
            </CardItem>

            {/* CTA with 3D effect */}
            <CardItem
              translateZ="80"
              className="mt-auto flex items-center gap-2 text-[#1E92FF] opacity-0 transition-all duration-300 group-hover/card:opacity-100"
            >
              <span className="text-sm font-medium">Explore Solution</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </CardItem>
          </CardBody>
        </Link>
      </CardContainer>
    </motion.div>
  );
};

export default Service3DCard;
