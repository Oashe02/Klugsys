"use server";
import prisma from "@/lib/prisma";

export async function increaseBlogViewCount(blogId: string) {
  await prisma.blog.update({
    where: { id: blogId },
    data: { viewCount: { increment: 1 } },
  });
}

export async function increaseBlogShareCount(blogId: string) {
  await prisma.blog.update({
    where: { id: blogId },
    data: { shareCount: { increment: 1 } },
  });
}
