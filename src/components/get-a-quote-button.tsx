"use client";
import { ContactComponent } from "@/components/contact-us-form";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogHeader,
  DialogContent,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function GetAQuoteButton({ className }: { className?: string }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const t = useTranslations();
  const data: LangType["Navbar"] = t.raw("Navbar");
  const contact = data.contactForm;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button
          className={cn(
            "w-max rounded-full border-accent-foreground/20 bg-transparent transition-all duration-300 ease-in-out hover:[box-shadow:0px_0px_10px_rgba(255,255,150)]",
            className,
          )}
          variant="outline"
        >
          {contact.title}
        </Button>
      </DialogTrigger>
      <AnimatePresence>
        {isDialogOpen && (
          <DialogContent
            aria-describedby={contact.header.title}
            aria-description={contact.header.title}
            className="max-w-[90vw] border-none bg-white/0 p-0 md:w-fit"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 300 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 300 }}
              transition={{ type: "spring", duration: 0.7 }}
            >
              <DialogHeader className="sr-only">
                <DialogTitle>{contact.title}</DialogTitle>
                <DialogDescription>{contact.title}</DialogDescription>
              </DialogHeader>
              <ContactComponent
                className="bg-background p-2 shadow-none"
                contact={contact}
              />
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
