"use client";
import Link from "@/components/locale-link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";

interface NavItemProps {
  href: string;
  title: string;
  redirect?: boolean;
  className?: string;
  whiteLine?: boolean;
  onClick?: () => void;
  locale?: "en" | "ar";
}

export const AnimatedNavItem: React.FC<NavItemProps> = ({
  href,
  title,
  redirect,
  className,
  whiteLine,
  onClick,
}) => {
  const { locale } = useParams();
  return (
    <motion.div className="group relative inline-block w-max" onClick={onClick}>
      <Link
        href={href}
        target={redirect ? "_blank" : "_self"}
        className={cn(
          "block py-2 text-accent-foreground transition-colors hover:text-foreground",
          className,
        )}
      >
        {title}
      </Link>
      <span
        className={cn(
          "absolute bottom-2 h-0.5 w-0 rounded-sm transition-all duration-300 ease-in-out group-hover:w-full",
          whiteLine ? "bg-white" : "bg-foreground",
          locale === "ar" ? "right-0" : "left-0",
        )}
      />
    </motion.div>
  );
};
