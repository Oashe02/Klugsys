"use client";

import Link from "@/components/locale-link";
import { FlattenBlog } from "@/lib/utils";
import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import Image from "next/image";
import {
  Card,
  CardFooter,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

interface BlogCardProps {
  post: FlattenBlog;
  index: number;
}

export function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.2 }}
      className="h-full"
    >
      <Link href={`/blog/read/${post.slug}`}>
        <Card className="group flex h-full flex-col rounded-[1px] border transition-all ease-in-out hover:border-foreground">
          <CardHeader className="p-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[3/2] w-full overflow-hidden"
            >
              <Badge
                className="absolute right-0.5 top-0.5 z-10 scale-75 pt-1 text-xs sm:right-1 sm:top-1"
                variant={"secondary"}
              >
                {post.category}
              </Badge>
              <Image
                src={post.image!}
                alt={"Blog - " + post.title}
                fill
                sizes="(max-width: 768px) 75vw, 100vw"
                className="object-cover transition-all duration-300 ease-in-out group-hover:scale-110"
              />
            </motion.div>
          </CardHeader>
          <CardContent className="p-3 pb-2 sm:p-6 sm:pb-4">
            <h5 className="mb-1 line-clamp-2 text-lg font-semibold leading-6 tracking-wide sm:mb-2 sm:text-xl sm:leading-7">
              {post.title}
            </h5>
            <h6 className="line-clamp-3 text-sm text-muted-foreground sm:text-base">
              {post.content}
            </h6>
          </CardContent>
          <CardFooter className="mt-auto bg-background/50 px-3 py-2 sm:px-6 sm:py-4">
            <p
              suppressHydrationWarning
              className="text-xs font-semibold tracking-wider text-muted-foreground sm:text-sm"
            >
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
