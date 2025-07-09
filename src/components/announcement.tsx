"use client";
import { XIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Announcement() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("announcementDismissed");
    if (dismissed) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("announcementDismissed", "true");
  };

  return isVisible ? (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0, height: "auto" }}
        animate={{ y: 0, opacity: 1, height: "auto" }}
        exit={{ y: -100, opacity: 0, height: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ overflow: "hidden" }}
        className="flex w-full items-center justify-between gap-4 bg-secondary p-4 text-black"
      >
        <p className="text-xs sm:text-sm lg:text-base">
          We have launched more than 20 products! Check out now!
        </p>

        <motion.button
          aria-label="Dismiss"
          className="shrink-0 rounded-full bg-white p-2 text-black transition"
          onClick={handleDismiss}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <XIcon size={12} />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  ) : (
    ""
  );
}
