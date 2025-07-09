import { formatDistanceToNowStrict, formatDate } from "date-fns";
import { clsx, type ClassValue } from "clsx";
import { routing } from "@/i18n/routing";
import { twMerge } from "tailwind-merge";
import { Blog } from "@prisma/client";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeDate(from: Date) {
  const curr = new Date();
  if (curr.getTime() - from.getTime() < 24 * 60 * 60 * 1000)
    return formatDistanceToNowStrict(from, { addSuffix: true });

  return formatDate(from, "dd MMM yyyy");
}

export function flatBlogPost({
  locale,
  post,
}: {
  locale: (typeof routing.locales)[number];
  post: Blog;
}) {
  const { en, ar, ...baseData } = post;
  const flattenBlog = { ...baseData, ...post[locale] };
  return flattenBlog;
}
export type FlattenBlog = ReturnType<typeof flatBlogPost>;

export function genrateUUIDV4() {
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (
      +c ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))
    ).toString(16),
  );
}
