import { Category } from "@prisma/client";
import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().trim().email(),
  displayName: z
    .string({ message: "Display name is required" })
    .nonempty("Display name is required")
    .min(3, "Display name must be at least 3 characters long")
    .trim()
    .regex(/^[a-zA-Z -0-9_-]+$/, "Special characters are not allowed"),
  password: z
    .string()
    .nonempty()
    .min(8, "Password must be at least 8 characters long"),
});
export type SignUpValues = z.infer<typeof signupSchema>;

export const signInSchema = z.object({
  email: z.string().nonempty().trim().email(),
  password: z
    .string()
    .nonempty()
    .min(8, "Password must be at least 8 characters long"),
});
export type SignInValues = z.infer<typeof signInSchema>;

export const BlogContentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(10, "Content must be at least 10 characters long"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
});

export const BlogSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  image: z.any(),
  video: z.string().url("Invalid video URL").optional(),
  gallery: z.array(z.string().url("Invalid gallery image URL")),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  category: z.nativeEnum(Category),
  en: BlogContentSchema,
  ar: BlogContentSchema,
});
export type BlogSchemaValues = z.infer<typeof BlogSchema>;
