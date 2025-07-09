"use server";
import { BlogSchemaValues } from "@/lib/validation";
import { revalidateTag } from "next/cache";
import { validateRequest } from "@/auth";
import prisma from "@/lib/prisma";

export async function createBlog(blogData: BlogSchemaValues) {
  try {
    const { user } = await validateRequest();
    if (!user) throw { err: "Unauthorized" };

    if (user.authority == "contents")
      throw {
        err: `Admin(${user.email}) does not have permission to create blogs`,
      };
    if (!blogData.image && !blogData.video) {
      throw { err: "Blog must have either an image or video" };
    }
    blogData.slug = blogData.slug.slice(0, 150);
    await prisma.blog.create({ data: blogData });
    await revalidateBlogs();
    return { message: "Blog created successfully", error: null };
  } catch (error: any) {
    console.error("Create blog error", error);
    if (error.meta.target == "blogs_slug_key")
      error.err = "Blog with same title exists, please choose another title";
    return { error: error.err || error.message || "Internal Server Error" };
  }
}

export async function updateBlog({
  blogId,
  blogData,
}: {
  blogId: string;
  blogData: BlogSchemaValues;
}) {
  try {
    const { user } = await validateRequest();
    if (!user) throw { err: "Unauthorized" };

    if (user.authority == "contents")
      throw {
        err: `Admin(${user.email}) does not have permission to delete blogs`,
      };
    if (!blogData.image && !blogData.video)
      throw { err: "Blog must have either an image or video" };
    blogData.slug = blogData.slug.slice(0, 150);
    await prisma.blog.update({
      where: {
        id: blogId,
      },
      data: blogData,
    });
    await revalidateBlogs();
    return { message: "Blog updated successfully", error: null };
  } catch (error: any) {
    console.error("Update blog error", error);
    if (error.meta.target == "blogs_slug_key")
      error.err = "Blog with same title exists, please choose another title";
    return { error: error.err || error.message || "Internal Server Error" };
  }
}

export async function deleteBlog(blogId: string) {
  try {
    const { user } = await validateRequest();
    if (!user) throw { err: "Unauthorized" };

    if (user.authority == "contents")
      throw {
        err: `Admin(${user.email}) does not have permission to delete blogs`,
      };
    await prisma.blog.delete({
      where: { id: blogId },
    });
    await revalidateBlogs();
    return { message: "Blog deleted successfully" };
  } catch (error: any) {
    console.error("Update blog error", error);
    if (error?.meta?.target == "blogs_slug_key")
      error.err = "Blog with same title exists, please choose another title";
    return { error: error.err || error.message || "Internal Server Error" };
  }
}

export async function revalidateBlogs() {
  revalidateTag("blogs");
}
