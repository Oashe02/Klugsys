import { AdminBlogCard } from "@/components/admin/blog/blog-card";
import { Button } from "@/components/ui/button";
import Link from "@/components/locale-link";
import { Blog } from "@prisma/client";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import { RevalidateBlogButton } from "./navbar";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function AdminPage() {
  const blogs = await prisma.blog.findMany();
  return (
    <section className="p-4">
      <div className="flex items-center justify-between">
        <Link href={"/admin/blog"} passHref>
          <Button variant={"secondary"} className="font-bold">
            New Blog
          </Button>
        </Link>
        <RevalidateBlogButton />
      </div>
      <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center gap-4">
        <ListBlogs blogs={blogs} />
      </div>
    </section>
  );
}

function ListBlogs({ blogs }: { blogs: Blog[] }) {
  return (
    <section>
      <h3 className="mb-5 text-center text-4xl font-bold text-accent-foreground sm:mb-6 md:mb-7 md:text-5xl">
        All blogs
      </h3>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-6">
        {blogs.map((post, index) => (
          <div key={index}>
            <AdminBlogCard post={post} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
