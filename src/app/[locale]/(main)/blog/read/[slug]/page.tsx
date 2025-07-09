import { getBlogs } from "@/components/blogs";
import { notFound } from "next/navigation";
import { flatBlogPost } from "@/lib/utils";
import BlogPostClient from "./blog";
import prisma from "@/lib/prisma";

export const revalidate = 15;

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({
  params: { slug, locale },
}: {
  params: { slug: string; locale: "en" | "ar" };
}) {
  const post = await prisma.blog.findUnique({
    where: { slug, status: "PUBLISHED" },
  });

  if (!post) notFound();
  const flattenBlog = flatBlogPost({ post, locale });

  return <BlogPostClient post={flattenBlog} />;
}
