"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useRouter } from "next/navigation";

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
    desc?: string;
  }[];
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig,
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig,
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig,
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig,
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig,
  );

  return (
    <div
      ref={ref}
      className="relative flex h-[300vh] flex-col self-auto overflow-hidden bg-[#131313] py-40 antialiased [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="mb-20 flex flex-row-reverse space-x-20 space-x-reverse">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="mb-20 flex flex-row space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-20 space-x-reverse">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="relative left-0 top-0 mx-auto w-full max-w-7xl px-4 py-20 md:py-40">
      <motion.h1
        className="mb-8 text-2xl font-bold text-gray-400 md:text-7xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Related <br />
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Services & Solutions
        </span>
      </motion.h1>
      <motion.p
        className="mt-8 max-w-2xl text-base leading-relaxed text-gray-600 md:text-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Explore our comprehensive suite of services designed to transform your
        business with cutting-edge technology and innovative solutions that
        drive real results.
      </motion.p>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
    desc?: string;
  };
  translate: MotionValue<number>;
}) => {
  const router = useRouter();

  // Check if it's an external link
  const isExternalLink = product.link.startsWith("http");

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isExternalLink) {
      window.open(product.link, "_blank", "noopener,noreferrer");
    } else {
      router.push(product.link);
    }
  };

  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
        scale: 1.05,
      }}
      key={product.title}
      className="group/product relative h-60 w-[26rem] shrink-0 cursor-pointer"
      onClick={handleClick}
    >
      <div className="block group-hover/product:shadow-2xl">
        <motion.img
          src={product.thumbnail || "/placeholder.svg"}
          height="600"
          width="600"
          className="absolute inset-0 h-full w-full rounded-2xl border border-gray-700 object-cover object-left-top shadow-lg"
          alt={product.title}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/product:opacity-80"></div>

      {/* Title and Description Overlay */}
      <motion.div
        className="absolute bottom-6 left-6 right-6 rounded-xl bg-black/70 p-4 opacity-0 transition-opacity duration-300 group-hover/product:opacity-100"
        initial={{ y: 20 }}
        whileHover={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col gap-1">
          <span className="text-lg font-bold text-white">{product.title}</span>
          {product.desc && (
            <span className="text-sm font-light text-gray-200">
              {product.desc}
            </span>
          )}
        </div>
      </motion.div>

      {/* Enhanced hover effects */}
      <div className="absolute right-4 top-4 opacity-0 transition-opacity duration-300 group-hover/product:opacity-100">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
          <svg
            className="h-4 w-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isExternalLink
                  ? "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  : "M9 5l7 7-7 7"
              }
            />
          </svg>
        </div>
      </div>

      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent opacity-0 transition-all duration-300 group-hover/product:border-blue-400 group-hover/product:opacity-100"></div>

      {/* Click indicator */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-blue-400/10 opacity-0 transition-opacity duration-300 group-hover/product:opacity-100"></div>
    </motion.div>
  );
};
