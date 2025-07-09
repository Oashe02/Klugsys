// "use client";

// import { motion } from "framer-motion";
// import { cn } from "@/lib/utils";
// import { useState } from "react";
// import Image from "next/image";
// import Link from "@/components/locale-link";

// interface CatalogueGridProps {
//   items: {
//     image: string;
//     title: string;
//     pdf: string;
//   }[];
//   className?: string;
// }

// export default function CatalogueGrid({
//   items,
//   className,
// }: CatalogueGridProps) {
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

//   const imageVariants = {
//     hover: { scale: 1.05, transition: { duration: 0.3 } },
//     dim: { filter: "brightness(0.6)", transition: { duration: 0.3 } },
//     normal: {
//       scale: 1,
//       filter: "brightness(1)",
//       transition: { duration: 0.3 },
//     },
//   };

//   return (
//     <div className={cn("w-full", className)}>
//       <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
//         {items.map((el, idx) => (
//           <Link
//             key={idx}
//             href={`/product-catalogue/${el.pdf.toLowerCase()}`}
//             passHref
//           >
//             <motion.div
//               variants={imageVariants}
//               onHoverStart={() => setHoveredIndex(idx)}
//               onHoverEnd={() => setHoveredIndex(null)}
//               className={cn(
//                 "group relative grid h-40 w-full place-content-center overflow-hidden rounded transition-all duration-300 ease-in-out md:h-60",
//                 hoveredIndex === null || hoveredIndex === idx
//                   ? ""
//                   : "blur-[2px] brightness-75",
//               )}
//             >
//               <div className="absolute inset-0 z-0">
//                 <Image
//                   src={el.image}
//                   alt={"Blurred " + el.title.slice(0, 10)}
//                   width={100}
//                   height={100}
//                   className="h-full w-full object-cover blur-[2px] dark:opacity-30"
//                 />
//               </div>

//               <Image
//                 src={el.image}
//                 alt={"Catalogue " + el.title.slice(0, 10)}
//                 fill
//                 sizes="(max-width: 768px) 75vw, 50vw"
//                 className="z-10 object-contain"
//               />

//               <h2 className="absolute left-[50%] top-[50%] z-20 w-full translate-x-[-50%] translate-y-[-50%] transform bg-black/80 p-2 text-center text-lg font-bold uppercase text-white opacity-0 transition-all group-hover:opacity-100 sm:text-xl lg:text-2xl">
//                 {el.title}
//               </h2>
//             </motion.div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }



// first 
"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useState } from "react"
import Image from "next/image"
import Link from "@/components/locale-link"

interface CatalogueGridProps {
  items: {
    image: string
    title: string
    pdf: string
  }[]
  className?: string
}

export default function CatalogueGrid({ items, className }: CatalogueGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const imageVariants = {
    hover: { scale: 1.05, transition: { duration: 0.3 } },
    dim: { filter: "brightness(0.6)", transition: { duration: 0.3 } },
    normal: {
      scale: 1,
      filter: "brightness(1)",
      transition: { duration: 0.3 },
    },
  }

  // Function to get the correct path for each item
  const getItemPath = (pdf: string) => {
    // If it's a URL, use a special identifier
    if (pdf.startsWith("http")) {
      return "/product-catalogue/diyar"
    }
    // Otherwise use the pdf value directly
    return `/product-catalogue/${pdf.toLowerCase()}`
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((el, idx) => (
          <Link key={idx} href={getItemPath(el.pdf)} passHref>
            <motion.div
              variants={imageVariants}
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex(null)}
              className={cn(
                "group relative grid h-40 w-full place-content-center overflow-hidden rounded transition-all duration-300 ease-in-out md:h-60",
                hoveredIndex === null || hoveredIndex === idx ? "" : "blur-[2px] brightness-75",
              )}
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={el.image || "/placeholder.svg"}
                  alt={"Blurred " + el.title.slice(0, 10)}
                  width={100}
                  height={100}
                  className="h-full w-full object-cover blur-[2px] dark:opacity-30"
                />
              </div>

              <Image
                src={el.image || "/placeholder.svg"}
                alt={"Catalogue " + el.title.slice(0, 10)}
                fill
                sizes="(max-width: 768px) 75vw, 50vw"
                className="z-10 object-contain"
              />

              <h2 className="absolute left-[50%] top-[50%] z-20 w-full translate-x-[-50%] translate-y-[-50%] transform bg-black/80 p-2 text-center text-lg font-bold uppercase text-white opacity-0 transition-all group-hover:opacity-100 sm:text-xl lg:text-2xl">
                {el.title}
              </h2>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  )
}

