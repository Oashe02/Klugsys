// "use client";

// import { useState, useEffect, useRef, Dispatch, SetStateAction } from "react";
// import { X, ChevronLeft, ChevronRight } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { useTranslations } from "next-intl";
// import { LangType } from "@/types/lang";
// import { cn } from "@/lib/utils";
// import Image from "next/image";

// export default function HeritagePopup() {
//   const [isOpen, setIsOpen] = useState(true);
//   return isOpen ? <Popup isOpen={isOpen} setIsOpen={setIsOpen} /> : null;
// }

// function Popup({
//   isOpen,
//   setIsOpen,
// }: {
//   isOpen: boolean;
//   setIsOpen: Dispatch<SetStateAction<boolean>>;
// }) {
//   const data: LangType["HeritagePopup"] =
//     useTranslations().raw("HeritagePopup");
//   const [isMinimized, setIsMinimized] = useState(true);
//   const popupRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50 && isOpen && !isMinimized) {
//         setIsMinimized(true);
//       }
//       if (window.scrollY < 50 && isMinimized) {
//         setIsMinimized(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [isOpen, isMinimized, setIsOpen]);
//   useEffect(() => {
//     setTimeout(() => {
//       setIsMinimized(true);
//     }, 6500);
//   }, []);

//   useEffect(() => {
//     const timer1 = setTimeout(() => {
//       setIsMinimized(false);
//     }, 2500);

//     const timer2 = setTimeout(() => {
//       setIsMinimized(true);
//     }, 7500);

//     return () => {
//       clearTimeout(timer1);
//       clearTimeout(timer2);
//     };
//   }, []);

//   const toggleMinimized = () => {
//     setIsMinimized(!isMinimized);
//   };

//   const handleClose = () => {
//     setIsOpen(false);
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       ref={popupRef}
//       className={cn(
//         "fixed top-16 z-40 transition-all duration-500 ease-in-out lg:top-[120px]",
//         isMinimized
//           ? "ltr:right-[-28rem] rtl:left-[-28rem]"
//           : "ltr:right-0 rtl:left-0",
//       )}
//     >
//       <div className="flex items-start">
//         <button
//           onClick={toggleMinimized}
//           className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground shadow-md transition-all ltr:rounded-l-lg rtl:rounded-r-lg"
//           aria-label={isMinimized ? "Expand popup" : "Minimize popup"}
//         >
//           {isMinimized ? (
//             <ChevronLeft className="size-5 rtl:rotate-180" />
//           ) : (
//             <ChevronRight className="size-5 rtl:rotate-180" />
//           )}
//         </button>
//         <Card className="relative w-full max-w-md overflow-hidden rounded-none border-none shadow-lg outline-none ltr:rounded-bl-xl rtl:rounded-br-xl">
//           <button
//             onClick={handleClose}
//             className="absolute top-4 z-10 rounded-full bg-foreground p-1 text-background ltr:right-4 rtl:left-4"
//             aria-label="Close popup"
//           >
//             <X className="size-2.5" />
//           </button>
//           <CardContent className="p-0">
//             <div className="flex flex-col md:ltr:flex-row md:rtl:flex-row-reverse">
//               <div className="relative h-24 md:h-auto md:w-1/2">
//                 <Image
//                   src="/heritage_building.png"
//                   alt="Univest Heritage Building"
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//               </div>
//               <div className="flex flex-col justify-center p-4 md:w-1/2">
//                 <h2 className="mb-2 text-base font-bold md:text-xl">
//                   {data.title}
//                 </h2>
//                 <p className="mb-4 text-sm text-muted-foreground">
//                   {data.content}
//                 </p>
//                 <div className="flex flex-col gap-2 sm:flex-row">
//                   <Button
//                     onClick={() =>
//                       window.open("/social-responsibility/?q=3", "_blank")
//                     }
//                     className="w-full"
//                   >
//                     {data.button}
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


"use client"

import { useState, useEffect, useRef, type Dispatch, type SetStateAction } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"
import type { LangType } from "@/types/lang"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function HeritagePopup() {
  const [isOpen, setIsOpen] = useState(true)
  return isOpen ? <Popup isOpen={isOpen} setIsOpen={setIsOpen} /> : null
}

function Popup({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}) {
  const data: LangType["HeritagePopups"] = useTranslations().raw("HeritagePopups")
  const [isMinimized, setIsMinimized] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const popupRef = useRef<HTMLDivElement>(null)

  const totalItems = data.length

  // Auto-slide functionality
  useEffect(() => {
    const autoSlideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalItems)
    }, 10000) 

    return () => {
      clearInterval(autoSlideInterval)
    }
  }, [totalItems])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && isOpen && !isMinimized) {
        setIsMinimized(true)
      }
      if (window.scrollY < 50 && isMinimized) {
        setIsMinimized(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [isOpen, isMinimized, setIsOpen])

  useEffect(() => {
    setTimeout(() => {
      setIsMinimized(true)
    }, 6500)
  }, [])

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsMinimized(false)
    }, 2500)

    const timer2 = setTimeout(() => {
      setIsMinimized(true)
    }, 7500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const toggleMinimized = () => {
    setIsMinimized(!isMinimized)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  if (!isOpen) return null

  const currentItem = data[currentIndex]

  return (
    <div
      ref={popupRef}
      className={cn(
        "fixed top-16 z-40 transition-all duration-500 ease-in-out lg:top-[120px]",
        isMinimized ? "ltr:right-[-28rem] rtl:left-[-28rem]" : "ltr:right-0 rtl:left-0",
      )}
    >
      <div className="flex items-start">
        <button
          onClick={toggleMinimized}
          className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground shadow-md transition-all ltr:rounded-l-lg rtl:rounded-r-lg"
          aria-label={isMinimized ? "Expand popup" : "Minimize popup"}
        >
          {isMinimized ? (
            <ChevronLeft className="size-5 rtl:rotate-180" />
          ) : (
            <ChevronRight className="size-5 rtl:rotate-180" />
          )}
        </button>
        <Card className="relative w-full max-w-md overflow-hidden rounded-none border-none shadow-lg outline-none ltr:rounded-bl-xl rtl:rounded-br-xl">
          <button
            onClick={handleClose}
            className="absolute top-4 z-10 rounded-full bg-foreground p-1 text-background ltr:right-4 rtl:left-4"
            aria-label="Close popup"
          >
            <X className="size-2.5" />
          </button>
          <CardContent className="p-0 relative">
            <div className="flex flex-col md:ltr:flex-row md:rtl:flex-row-reverse">
              <div className="relative h-24 md:h-auto md:w-1/2">
                <Image
                  src={currentItem.image || "/placeholder.svg"}
                  alt={currentItem.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center p-4 md:w-1/2">
                <h2 className="mb-2 text-base font-bold md:text-xl">{currentItem.title}</h2>
                <p className="mb-4 text-sm text-muted-foreground">{currentItem.content}</p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button onClick={() => window.open(currentItem.link, "_blank")} className="w-full">
                    {currentItem.button}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

