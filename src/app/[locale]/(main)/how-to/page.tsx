import { getBlogs } from "@/components/blogs";
import HowToPageClient from "./how-to-client";

export default async function HowToPage() {
  const blogs = await getBlogs();
  return <HowToPageClient blogs={blogs} />;
}
