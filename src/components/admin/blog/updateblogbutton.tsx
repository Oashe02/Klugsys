"use client";
import { Button } from "@/components/ui/button";
import { updateBlogs } from "./update-blog";

export default function UpdateBlogButton() {
  return <Button onClick={() => updateBlogs()}>Update blog</Button>;
}
