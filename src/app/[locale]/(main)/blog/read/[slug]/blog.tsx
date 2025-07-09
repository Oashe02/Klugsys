"use client";

import { increaseBlogShareCount, increaseBlogViewCount } from "../../actions";
import { AnimatedNavItem } from "@/components/animated-nav-item";
import { cn, type FlattenBlog } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Eye, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Image from "next/image";
import {
  Card,
  CardFooter,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

interface BlogPostClientProps {
  post: FlattenBlog;
  className?: string;
  disableLink?: boolean;
}

export default function BlogPostClient({
  post,
  className,
  disableLink = false,
}: BlogPostClientProps) {
  const t = useTranslations();
  const [isShared, setIsShared] = useState(false);

  async function handleShareOrCopy() {
    const link = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this out!",
          text: "I found this interesting. Have a look:",
          url: link,
        });
        if (!isShared) {
          setIsShared(true);
          await increaseBlogShareCount(post.id);
        }
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(link);
        toast.success("Link copied to clipboard!");
        if (!isShared) {
          setIsShared(true);
          await increaseBlogShareCount(post.id);
        }
      } catch (error) {
        console.error("Failed to copy link:", error);
        toast.error("Failed to copy link");
      }
    }
  }

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    const sessionKey = `blog_view_${post.id}`;
    const hasViewed = sessionStorage.getItem(sessionKey);

    if (!hasViewed) {
      timer = setTimeout(() => {
        increaseBlogViewCount(post.id).then(() => {
          sessionStorage.setItem(sessionKey, "true");
        });
      }, 10000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [post.id]);

  const router = useRouter();
  return (
    <article className={cn("px-4 py-8", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl"
      >
        <Card className="overflow-hidden border-0 bg-transparent shadow-none">
          <CardHeader className="p-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-video"
            >
              <Image
                src={post.image! || "/placeholder.svg"}
                alt={"Blog - " + post.title}
                fill
                quality={100}
                unoptimized
                sizes="100vw"
                className="rounded-b-[2px] rounded-t-lg object-cover"
              />
            </motion.div>
          </CardHeader>
          <CardContent className="px-0 py-6">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-4 text-3xl font-bold"
            >
              {post.title}
            </motion.h1>
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="tracking-wider text-muted-foreground"
                suppressHydrationWarning
              >
                {new Date(post.createdAt).toLocaleDateString()}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex items-center gap-6"
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {post.viewCount.toLocaleString()}
                  </span>
                </div>

                <Button
                  variant={"ghost"}
                  className="flex items-center gap-2 text-muted-foreground"
                  onClick={handleShareOrCopy}
                >
                  <Share2 className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {post.shareCount.toLocaleString()}
                  </span>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="prose max-w-none text-lg"
            >
              <p>{post.content}</p>
            </motion.div>
          </CardContent>
          <CardFooter className="px-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex w-full items-center justify-between"
            >
              <div>
                {disableLink ? (
                  ""
                ) : (
                  <AnimatedNavItem
                    href="#"
                    title={t("BlogPage.backToBlog")}
                    className="w-max"
                    onClick={() => {
                      if (window.history.length > 1) {
                        router.back();
                      } else {
                        router.push("/blog");
                      }
                    }}
                  />
                )}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex items-center gap-4 sm:hidden"
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {post.viewCount.toLocaleString()}
                  </span>
                </div>

                <Button
                  variant={"ghost"}
                  className="flex items-center gap-2 text-muted-foreground"
                  onClick={handleShareOrCopy}
                >
                  <Share2 className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {post.shareCount.toLocaleString()}
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </CardFooter>
        </Card>
      </motion.div>
    </article>
  );
}
