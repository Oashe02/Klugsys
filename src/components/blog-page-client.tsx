"use client";
import { cn, flatBlogPost, FlattenBlog } from "@/lib/utils";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { BlogCard } from "./blog-card";
import { Blog } from "@prisma/client";

export default function BlogPageClient({
  blogs,
  className,
  take,
}: {
  blogs: Blog[];
  className?: string;
  take: number;
}) {
  const { locale }: { locale: "ar" | "en" } = useParams();
  const t = useTranslations();

  const data: LangType["BlogPage"] = t.raw("BlogPage");
  const posts: FlattenBlog[] = blogs.map((post: any) =>
    flatBlogPost({ post, locale }),
  );

  return (
    <div className={cn("mx-auto max-w-7xl px-4 py-8", className)}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-10 text-center"
      >
        <h3 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
          {data.title}
        </h3>
        <h4 className="mx-auto max-w-2xl text-muted-foreground">
          {data.subTitle}
        </h4>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:gap-6"
      >
        {posts.slice(0, take).map((post, index) => (
          <BlogCard key={post.id} post={post} index={index} />
        ))}
      </motion.div>
    </div>
  );
}
