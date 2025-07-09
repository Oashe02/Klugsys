"use client";

import { ButtonProps } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface ChangeThemeButtonProps extends ButtonProps {
  className?: string;
  iconSize?: number;
}
export default function ChangeThemeButton({
  className,
  iconSize = 20,
  ...props
}: ChangeThemeButtonProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getNextTheme = (currentTheme: string) => {
    switch (currentTheme) {
      case "light":
        return "dark";
      case "dark":
        return "light";
      default:
        return "dark";
    }
  };
  if (!mounted) return null;

  return (
    <button
      dir="ltr"
      aria-label="Change theme"
      variant={"ghost"}
      title={`Change to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={() => setTheme(getNextTheme(theme as string))}
      className={cn(
        "relative flex h-10 items-center justify-between gap-x-4 rounded-full border border-accent-foreground/10 px-[9px] transition-all duration-200 ease-in-out",
        className,
      )}
      {...props}
    >
      <motion.div
        className="absolute bottom-0 top-0 aspect-square h-full p-0.5"
        initial={false}
        animate={{
          left: theme === "dark" ? "calc(100% - 38px)" : "0px",
        }}
        transition={{
          stiffness: 300,
          damping: 25,
        }}
      >
        <div className="h-full w-full rounded-full bg-foreground" />
      </motion.div>

      <motion.div
        className="z-10 flex items-center justify-center"
        animate={{ opacity: theme === "light" ? 1 : 0.5 }}
        transition={{ duration: 0.3 }}
      >
        <Sun size={iconSize} className="rounded-full text-white" />
      </motion.div>

      <motion.div
        className="z-10 flex items-center justify-center"
        animate={{ opacity: theme === "dark" ? 1 : 0.5 }}
        transition={{ duration: 0.3 }}
      >
        <Moon size={iconSize} className="rounded-full text-black" />
      </motion.div>
    </button>
  );
}
