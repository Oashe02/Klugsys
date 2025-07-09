import BlogPostClient from "@/app/[locale]/(main)/blog/read/[slug]/blog";
import { Button } from "@/components/ui/button";
import Link from "@/components/locale-link";
import { notFound } from "next/navigation";
import { flatBlogPost } from "@/lib/utils";
import prisma from "@/lib/prisma";

export default async function BlogPost({
  params: { slug, locale },
}: {
  params: { slug: string; locale: "en" | "ar" };
}) {
  const post = await prisma.blog.findUnique({
    where: { slug },
  });

  if (!post) notFound();
  const flattenBlog = flatBlogPost({ post, locale });

  return (
    <div className="p-4">
      <div className="mx-auto flex max-w-4xl justify-end">
        <Link href={`/admin/blog?edit=${post.id}`}>
          <Button variant={"secondary"}>Edit This Blog</Button>
        </Link>
      </div>
      <BlogPostClient post={flattenBlog} className="px-0" />;
    </div>
  );
}
