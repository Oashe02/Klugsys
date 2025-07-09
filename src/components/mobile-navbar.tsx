"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { GetAQuoteButton } from "./get-a-quote-button";
import ChangeThemeButton from "./change-theme-button";
import ChangeLangButton from "./change-lang-button";
import { useTranslations } from "next-intl";
import Link from "@/components/locale-link";
import { Menu, XIcon } from "lucide-react";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Drawer,
  DrawerTitle,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
  DrawerContent,
  DrawerDescription,
} from "@/components/ui/drawer";

interface MobileNavbarProps extends ButtonProps {
  className?: string;
}

export function MobileNavbar({ className, ...props }: MobileNavbarProps) {
  const t = useTranslations("Navbar");
  const navItems: LangType["Navbar"]["navItems"] = t.raw("navItems");
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* Drawer trigger button */}
      <DrawerTrigger suppressHydrationWarning asChild className={cn(className)}>
        <abbr
          className="cursor-pointer"
          aria-label={t("openMenu")}
          variant={"ghost"}
          size={"icon"}
          {...props}
        >
          <span className="flex items-center">
            <XIcon size={32} className={cn(!open && "hidden")} />
            <Menu size={32} className={cn(open && "hidden")} />
            <span className="sr-only">{t("openMenu")}</span>
          </span>
        </abbr>
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("menuTitle")}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {t("menuTitle")}
          </DrawerDescription>
          <div className="flex gap-x-2">
            <ChangeThemeButton className="w-min" />
            <ChangeLangButton />
            <GetAQuoteButton />
          </div>
        </DrawerHeader>

        <nav className="px-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <DrawerClose asChild>
                  <Link
                    href={item.href}
                    target={item.redirect ? "_blank" : "_self"}
                    className="block py-2 text-xl font-bold uppercase transition-colors hover:text-muted-foreground"
                  >
                    {item.title}
                  </Link>
                </DrawerClose>
              </li>
            ))}
          </ul>
        </nav>

        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">{t("close")}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
