"use client";

import { AnimatedNavItem } from "@/components/animated-nav-item";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const t = useTranslations();
  const data: LangType["CookieConsent"] = t.raw("CookieConsent");
  useEffect(() => {
    const isConsented = localStorage.getItem("isConsented");
    if (!isConsented) {
      setMounted(true);
    }
  }, []);

  function handleAccept() {
    setMounted(false);
    localStorage.setItem("isConsented", "true");
  }
  const pathname = usePathname();
  const isHomepage = pathname.split("/").filter(Boolean).length === 1;
  return (
    <AnimatePresence>
      {mounted && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={cn(
            "fixed bottom-2 z-50 mx-auto w-full max-w-xl px-1 sm:px-2 lg:px-4",
            isHomepage && "sm:left-24",
          )}
        >
          <motion.div
            className="bg-scard relative overflow-hidden rounded-lg border-border"
            initial={{ borderRadius: 16 }}
          >
            <div className="flex flex-col items-center justify-between gap-2 bg-card/5 px-6 py-3 backdrop-blur-sm sm:flex-row sm:gap-4">
              <div className="flex items-center gap-2 sm:text-center">
                <div className="text-sm leading-3 sm:text-base">
                  {data.content}{" "}
                  <AnimatedNavItem
                    href="/privacy-policy"
                    title={data.link}
                    className="font-medium text-primary"
                    onClick={handleAccept}
                  />
                </div>
              </div>
              <Button
                size="sm"
                onClick={handleAccept}
                className="mx-3 h-min w-full rounded-sm px-2 py-1.5 text-sm sm:w-auto"
              >
                {data.button}
              </Button>
            </div>
            <motion.button
              className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground hover:bg-muted"
              onClick={() => setMounted(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={16} />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
