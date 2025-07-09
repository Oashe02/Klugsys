"use client";
import { WHATS_APP_NUMBER } from "@/lib/constants";
import useScreenSize from "@/hooks/useScreenSize";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const position = {
  tl: {
    pos: "top-[90px] left-3 sm:left-10",
    sm: "left-[52px] top-[15px]",
    notSm: "-bottom-6",
  },
  tr: {
    pos: "top-[90px] right-3 sm:right-10",
    sm: "right-[52px] top-[15px]",
    notSm: "-bottom-6",
  },
  bl: {
    pos: "bottom-3 sm:bottom-7 left-3 sm:left-10",
    sm: "left-[52px] top-[15px]",
    notSm: "-top-6",
  },
  br: {
    pos: "bottom-3 sm:bottom-7 right-3 sm:right-10",
    sm: "right-[52px] top-[15px]",
    notSm: "-top-6",
  },
};

export default function FloatingWhatsapp({
  dir = "bl",
  className,
}: {
  dir?: "tl" | "tr" | "bl" | "br";
  className?: string;
}) {
  const t = useTranslations();
  const messages: LangType["FloatingMessage"] = t.raw("FloatingMessage");
  const [currentMessage, setCurrentMessage] = useState(messages[0]);
  let index = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      index = (index + 1) % messages.length;
      setCurrentMessage(messages[index]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { isSmallerThan } = useScreenSize(640);

  return (
    <div className={cn("bounce fixed z-50", position[dir].pos, className)}>
      <div className="relative flex flex-col items-center">
        <Badge
          variant={"secondary"}
          className={cn(
            "absolute w-max text-center text-[9px]",
            isClient
              ? isSmallerThan
                ? position[dir].sm
                : position[dir].notSm
              : position[dir].notSm,
          )}
        >
          {currentMessage}
        </Badge>
        <Link
          href={`https://wa.me/${WHATS_APP_NUMBER}?text=Hello`}
          target="_blank"
        >
          <div className="relative size-12 overflow-hidden rounded-full p-1 transition-all duration-500 hover:[box-shadow:0px_0px_10px_rgba(255,255,150)] xl:size-14">
            <Image
              src={"/univest-bot.jpg"}
              alt="univest bot"
              fill
              sizes="100vw"
              className="aspect-square"
            />
          </div>
        </Link>
      </div>
    </div>
  );
}
