"use client";
import { BlogSchema, type BlogSchemaValues } from "@/lib/validation";
import { createBlog, updateBlog, deleteBlog } from "./actions";
import { LoadingButton } from "@/components/loading-button";
import { Blog, BlogStatus, Category } from "@prisma/client";
import { useEffect, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import ImageInput from "@/components/crop-image";
import { uploadImage } from "@/lib/upload-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { genrateUUIDV4 } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Dialog,
  DialogTitle,
  DialogFooter,
  DialogHeader,
  DialogContent,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormItem,
  FormLabel,
  FormField,
  FormMessage,
  FormControl,
} from "@/components/ui/form";
import {
  Card,
  CardTitle,
  CardFooter,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

interface BlogFormProps {
  initialData: Blog | null;
}

export default function BlogForm({ initialData }: BlogFormProps) {
  const isEditMode = !!initialData;
  const [error, setError] = useState<string | undefined>();
  const [isPending, startTransition] = useTransition();
  const [croppedAvatar, setCroppedAvatar] = useState<string>("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const form = useForm<BlogSchemaValues>({
    resolver: zodResolver(BlogSchema),
    defaultValues: initialData
      ? {
          slug: initialData.slug,
          status: initialData.status as BlogStatus,
          gallery: initialData.gallery,
          category: initialData.category as Category,
          image: initialData.image || "",
          video: initialData.video || undefined,
          en: initialData.en,
          ar: initialData.ar,
        }
      : {
          slug: "",
          status: "PUBLISHED",
          gallery: [],
          category: "BLOG",
          image: "",
          en: {
            title: "",
            content: "",
            tags: [],
          },
          ar: {
            title: "",
            content: "",
            tags: [],
          },
        },
  });

  const englishTitle = form.watch("en.title");

  useEffect(() => {
    if (englishTitle) {
      const slug = englishTitle
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 150);
      form.setValue("slug", slug);
    } else {
      form.setValue("slug", "");
    }
  }, [englishTitle, form]);

  const [enTagsInput, setEnTagsInput] = useState(
    initialData?.en?.tags ? initialData.en.tags.join(" ") : "",
  );
  const [arTagsInput, setArTagsInput] = useState(
    initialData?.ar.tags ? initialData.ar.tags.join(" ") : "",
  );

  async function onSubmit(blogData: BlogSchemaValues) {
    setError(undefined);
    let imageUrl = blogData.image;
    if (croppedAvatar) {
      imageUrl = await uploadImage({
        base64Data: croppedAvatar,
        filename: `blog_image_${blogData.slug}_${genrateUUIDV4()}.webp`,
      });
    } else if (!isEditMode) {
      return form.setError("image", {
        type: "manual",
        message: "Image is required",
      });
    }
    blogData.image = imageUrl;

    startTransition(async () => {
      if (isEditMode) {
        const { error } = await updateBlog({
          blogId: initialData.id,
          blogData,
        });
        if (error) {
          setError(error);
          toast.error("Blog update failed", { description: error });
        } else {
          toast.success("Blog updated successfully");
        }
      } else {
        const { error } = await createBlog(blogData);
        if (error) {
          setError(error);
          toast.error("Blog creation failed", { description: error });
        } else {
          toast.success("Blog created successfully");
        }
      }
    });
  }

  return (
    <Form {...form}>
      <Card className="mx-auto w-full max-w-7xl">
        <CardHeader>
          <CardTitle>
            {isEditMode ? "Edit Blog Post" : "Create New Blog Post"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid gap-4 md:grid-cols-2"
          >
            <div className="flex flex-col space-y-4">
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug (Auto Generated)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="my-new-blog-post"
                        {...field}
                        disabled
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Blog Image (Thumbnail)</FormLabel>
                    <FormControl>
                      <ImageInput
                        src={croppedAvatar || field.value}
                        onImageCropped={setCroppedAvatar}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 sm:flex-row">
                <FormField
                  control={form.control}
                  name="en.title"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>English Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter English title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ar.title"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Arabic Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Arabic title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <FormField
                  control={form.control}
                  name="en.content"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>English Content</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter English content"
                          {...field}
                          className="min-h-[100px]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ar.content"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Arabic Content</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter Arabic content"
                          {...field}
                          className="min-h-[100px]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <FormField
                  control={form.control}
                  name="en.tags"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>English Tags</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Space separated (e.g. tag1 tag2)"
                          value={enTagsInput}
                          onChange={(e) => setEnTagsInput(e.target.value)}
                          onBlur={() =>
                            field.onChange(
                              enTagsInput
                                .split(" ")
                                .map((tag) => tag.trim())
                                .filter(Boolean),
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ar.tags"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Arabic Tags</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Space separated (e.g. تصنيف تصنيف2)"
                          value={arTagsInput}
                          onChange={(e) => setArTagsInput(e.target.value)}
                          onBlur={() =>
                            field.onChange(
                              arTagsInput
                                .split(" ")
                                .map((tag) => tag.trim())
                                .filter(Boolean),
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.keys(Category).map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.keys(BlogStatus).map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </form>
          {error && (
            <p className="mt-4 text-center text-sm font-medium text-destructive md:text-base">
              {error}
            </p>
          )}
        </CardContent>
        <CardFooter className="flex flex-row justify-between gap-4">
          <LoadingButton
            isLoading={isPending}
            onClick={form.handleSubmit(onSubmit)}
            className="flex-1"
          >
            {isEditMode ? "Update Blog Post" : "Create Blog Post"}
          </LoadingButton>

          {isEditMode && (
            <Button
              variant="destructive"
              onClick={() => setDeleteDialogOpen(true)}
            >
              <Trash2 />
              Delete Blog Post
            </Button>
          )}
        </CardFooter>
      </Card>
      {isEditMode && (
        <DeleteBlogDialog
          isOpen={deleteDialogOpen}
          setIsOpen={setDeleteDialogOpen}
          blogId={initialData.id}
          isPending={isPending}
          startTransition={startTransition}
        />
      )}
    </Form>
  );
}

function DeleteBlogDialog({
  isOpen,
  blogId,
  isPending,
  setIsOpen,
  startTransition,
}: {
  blogId: string;
  isOpen: boolean;
  isPending: boolean;
  setIsOpen: (isOpen: boolean) => void;
  startTransition: (fn: () => Promise<void>) => void;
}) {
  const router = useRouter();
  const generateMathProblem = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const type = Math.random() < 0.5 ? "+" : "-";
    const answer = type === "+" ? num1 + num2 : num1 - num2;
    return { num1, num2, type, answer };
  };

  const [mathProblem, setMathProblem] = useState(generateMathProblem);
  const [userAnswer, setUserAnswer] = useState("");
  const [verificationError, setVerificationError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMathProblem(generateMathProblem());
      setUserAnswer("");
      setVerificationError(false);
    }
  }, [isOpen]);

  const handleDelete = () => {
    if (parseInt(userAnswer) === mathProblem.answer) {
      startTransition(async () => {
        const { error } = await deleteBlog(blogId);
        if (error) {
          toast.error("Failed to delete blog post", {
            description: error,
          });
        } else {
          toast.success("Blog post deleted successfully");
          setIsOpen(false);
          router.replace("/admin/blog");
        }
      });
    } else {
      setVerificationError(true);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm Blog Deletion</DialogTitle>
          <DialogDescription>
            This action cannot be undone. The blog post will be permanently
            deleted from the website.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleDelete();
          }}
        >
          <div className="py-4">
            <p className="mb-2 font-medium">
              To confirm, please solve this simple math problem:
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="select-none text-lg font-bold">
                  {mathProblem.num1} {mathProblem.type} {mathProblem.num2} =
                </span>
                <Input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    setVerificationError(false);
                  }}
                  placeholder="?"
                  className="w-20 font-bold"
                />
              </div>
              {verificationError && (
                <p className="text-sm text-destructive">
                  Incorrect answer. Please try again.
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="flex flex-col gap-y-2 space-x-0 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <LoadingButton
              variant="destructive"
              isLoading={isPending}
              type="submit"
            >
              <Trash2 />
              Confirm
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
