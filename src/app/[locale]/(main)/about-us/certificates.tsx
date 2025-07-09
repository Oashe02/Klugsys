"use client";

import {
  CERTIFICATE_1,
  CERTIFICATE_2,
  CERTIFICATE_3,
  CERTIFICATE_4,
  CERTIFICATE_5,
  CERTIFICATE_6,
  CERTIFICATE_7,
} from "@/lib/assests";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

const certificates = [
  {
    src: CERTIFICATE_1,
    alt: "ISO 9001:2015 Certification",
    label: "ISO 9001:2015 Certification",
  },
  {
    src: CERTIFICATE_2,
    alt: "SASO Certification 1",
    label: "SASO Certification 1",
  },
  {
    src: CERTIFICATE_3,
    alt: "SASO Certification 2",
    label: "SASO Certification 2",
  },
  {
    src: CERTIFICATE_4,
    alt: "ASTM International",
    label: "ASTM International 2016",
  },
  {
    src: CERTIFICATE_5,
    alt: "NACE",
    label: "NACE",
  },
  {
    src: CERTIFICATE_6,
    alt: "SSPC Certificate",
    label: "SSPC Certificate",
  },
  {
    src: CERTIFICATE_7,
    alt: "U.S Green Buildong Council",
    label: "U.S Green Buildong Council since 2016",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

export default function QualityCertificates() {
  const [selectedImage, setSelectedImage] = useState<string>();
  const t = useTranslations();

  const data: LangType["AboutUsPage"]["qualityCertificates"] = t.raw(
    "AboutUsPage.qualityCertificates",
  );
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <motion.h2
        className="mb-6 text-center text-4xl font-bold md:text-5xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {data.title}
      </motion.h2>

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {certificates.map((certificate, idx) => (
          <motion.div
            key={idx}
            variants={fadeInUp}
            className="relative overflow-hidden rounded-lg shadow-lg"
          >
            <Dialog>
              <DialogTrigger onClick={() => setSelectedImage(certificate.src)}>
                <Image
                  src={certificate.src}
                  alt={certificate.alt}
                  width={400}
                  height={500}
                  className="h-full w-full cursor-pointer object-cover transition-transform hover:scale-105"
                />
              </DialogTrigger>
              <DialogContent className="flex items-center justify-center p-0.5">
                {selectedImage && (
                  <Image
                    src={selectedImage}
                    alt="Full Size Certificate"
                    width={800}
                    height={1000}
                    className="max-h-screen w-auto object-contain"
                  />
                )}
              </DialogContent>
            </Dialog>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
