import BlogPageClient from "./blog-page-client";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

export const getBlogs = unstable_cache(
  async () => {
    return prisma.blog.findMany({
      where: {
        status: "PUBLISHED",
      },
    });
  },
  ["blogs"],
  {
    tags: ["blogs"],
    revalidate: process.env.NODE_ENV === "production" ? undefined : false,
  },
);

export default async function Blogs({
  className,
  take,
}: {
  className?: string;
  take: number;
}) {
  try {
    const posts = await getBlogs();
    return <BlogPageClient blogs={posts} className={className} take={take} />;
  } catch {
    return (
      <div className="text-center text-xl text-destructive">
        Failed to load blogs
      </div>
    );
  }
}
