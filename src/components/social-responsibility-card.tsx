"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

interface SocialResponsibiltyCardProps {
  data: {
    title: string;
    image: string;
    detailImage: string;
    slug: string;
    content: string;
  };
  index: number;
}

export function SocialResponsibiltyCard({
  data,
  index,
}: SocialResponsibiltyCardProps) {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (params.get("q") === data.slug) {
      setOpen(true);
    }
  }, [data.slug, params]);

  const handleOpen = () => {
    router.push(`?q=${data.slug}`, { scroll: false });
    setOpen(true);
  };

  const handleClose = () => {
    router.push("?", { scroll: false });
    setOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.2 }}
      className="h-full"
    >
      <Dialog
        open={open}
        onOpenChange={(val) => (val ? handleOpen() : handleClose())}
      >
        <DialogTrigger asChild>
          <div onClick={handleOpen}>
            <Card className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border transition-all ease-in-out hover:border-foreground hover:shadow-md sm:rounded-2xl">
              <CardHeader className="p-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative aspect-[5/7] w-full overflow-hidden"
                >
                  <Image
                    src={data.image! || "/placeholder.svg"}
                    alt={"Social Responsibility - " + data.title.slice(0, 50)}
                    fill
                    sizes="100vw"
                    className="object-cover transition-all duration-300 ease-in-out group-hover:scale-110"
                    quality={100}
                  />
                </motion.div>
              </CardHeader>
              {/* <CardContent className="p-3 sm:p-4">
                <p className="line-clamp-3 text-sm font-medium sm:text-base lg:text-lg">
                  {data.title}
                </p>
              </CardContent> */}
            </Card>
          </div>
        </DialogTrigger>
        <DialogContent className="flex h-[90vh] max-w-5xl overflow-hidden p-0">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 z-50 rounded-full bg-background/80 p-2 backdrop-blur-sm transition-colors hover:bg-background"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </button>

          <div className="flex h-full w-full flex-col md:flex-row">
            {/* Image Section */}
            <div className="relative h-full w-full md:w-1/2">
              <Image
                src={data.detailImage! || "/placeholder.svg"}
                alt={"Social Responsibility - " + data.title.slice(0, 50)}
                fill
                className="h-full w-full object-contain"
                quality={100}
              />
            </div>

            {/* Content Section */}
            <div className="flex w-full flex-col overflow-y-auto bg-background p-6 md:w-1/2 md:p-8">
              {/* <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
                {data.title}
              </h2> */}
              <div className="prose prose-sm dark:prose-invert md:prose-base max-w-none md:mt-14">
                <p>{data.content}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
