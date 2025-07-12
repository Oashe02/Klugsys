"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";
import type { LangType } from "@/types/lang";
import { useTranslations } from "next-intl";
import Link from "@/components/locale-link";
import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import ChangeLangButton from "@/components/change-lang-button";
import ChangeThemeButton from "@/components/change-theme-button";
import { MobileNavbar } from "@/components/mobile-navbar";

const scrollToSection = (href: string) => {
  const section = document.getElementById(href);
  section?.scrollIntoView({ behavior: "smooth" });
};

const inclusions_routes = ["product-catalogue"];

export default function Navbar({ className }: { className?: string }) {
  const t = useTranslations();
  const data: LangType["Navbar"] = t.raw("Navbar");
  // Centralize nav links as an array of objects for both navbars
  const navLinks = [
    { href: "/services", title: "Services" },
    { href: "/portfolio", title: "Portfolio" },
    { href: "/about", title: "About Us" },
    { href: "/insights", title: "Insights" },
    { href: "/careers", title: "Careers" },
  ];

  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  const path = pathname.split("/")[2];
  const isInclusion = !inclusions_routes.includes(path);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = Number(scrollY.getPrevious());
    if (latest > previous && latest >= 80) setHidden(true);
    else setHidden(false);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden && isInclusion ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }}
      className={cn(
        "relative top-0 z-50 w-full bg-transparent",
        // isInclusion && "sticky",
        // className,
      )}
    >
      {/* First Navbar */}
      {/* <div
        dir="ltr"
        className="relative flex w-full items-center justify-between px-4"
      >
        <Link href="/" aria-label="Home" className="z-10">
          <Image
            src={TRANSPARENT_LOGO_FOOTER}
            alt="Univest logo"
            width={300}
            height={300}
            className="aspect-auto h-16 w-fit max-w-[72px] object-cover p-1 pl-0 dark:invert dark:saturate-0"
          />
        </Link>
        <div className="absolute left-0 hidden w-full items-center justify-center gap-2 md:flex">
          <ChangeLangButton />
          <ChangeThemeButton />
        </div>
        <div className="z-10 flex items-center lg:gap-2">
          <Link href="/" aria-label="Home" className="flex">
        //    <Image
          //    src={DYRUP_LOGO_1} // Light Mode Image
            //  alt="Dyrup Logo - Light"
           //   width={150}
           //   height={50}
          //    className="block aspect-auto h-16 w-auto object-contain dark:hidden"
            // />
//
          //  <Image
              // src={DYRUP_LOGO_2} // Dark Mode Image
          //     alt="Dyrup Logo - Dark"
          //     width={150}
          //     height={50}
          //     className="hidden aspect-auto h-16 w-auto object-contain dark:block"
          //   />
          // </Link>

          // <MobileNavbar className="lg:hidden" />
        // </div>
      // </div> */}

      {/* Second Navbar */}
      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between bg-transparent px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center">
          <Link href={"/"}>
            <Image
              src={"/assets/home/logo.png"}
              alt="KLUGSYS LOGO"
              width={130}
              height={60}
              className="h-auto w-24 object-contain sm:h-[80px] sm:w-[130px]"
            />
          </Link>
        </div>

        {/* Desktop menu */}
        <div className="hidden flex-1 justify-center md:flex">
          <div className="flex items-center space-x-2 rounded-full border border-gray-700 bg-[#181C23] px-4 py-2 sm:px-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-sm text-gray-300 transition-colors hover:text-white"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <ChangeLangButton />
          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="ml-2 rounded-full border border-gray-600 bg-transparent px-6 py-2 text-base font-semibold text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <MobileNavbar navItems={navLinks} />
        </div>
      </nav>
    </motion.header>
  );
}

function SearchButton({ searchPlaceholder = "" }) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.info("Comming soon..");
  }
  return (
    <>
      <form onSubmit={handleSubmit} className={"relative"}>
        <Input
          placeholder={searchPlaceholder}
          className="max-w-56 rounded-full border-accent-foreground/20 bg-transparent px-5 pe-10"
        />
        <Search className="absolute top-1/2 size-5 -translate-y-1/2 ltr:right-4 rtl:left-4" />
      </form>
    </>
  );
}
