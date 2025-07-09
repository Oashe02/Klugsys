import { Blog } from "@prisma/client";
import BlogForm from "./blog-form";
import prisma from "@/lib/prisma";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
};

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: { edit?: string };
}) {
  const blogId = searchParams.edit;
  let blog: Blog | null = null;

  if (blogId) {
    blog = await prisma.blog.findUnique({
      where: {
        id: blogId,
      },
    });
  }

  return (
    <section className="p-4">
      <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl flex-col justify-center">
        <BlogForm initialData={blog} />
      </div>
    </section>
  );
}
