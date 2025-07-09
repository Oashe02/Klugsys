"use client";

import { ChevronRight, ChevronLeft, Eye, Calendar } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { useParams } from "next/navigation";
import type { Blog } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

function AdviceCard({ blog, category }: { blog: Blog; category: string }) {
  const { locale } = useParams() as { locale: "en" | "ar" };
  const isRtl = locale === "ar";

  return (
    <Card key={blog.id} className="cursor-pointer overflow-hidden rounded-xl">
      <CardHeader className="relative aspect-video">
        {blog.image ? (
          <Image
            src={blog.image}
            alt={blog[locale].title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <span className="text-muted-foreground">
              {locale === "en" ? "No image available" : "لا توجد صورة متاحة"}
            </span>
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-primary/10 px-2 py-0.5">
            {locale === "en"
              ? category
              : category === "Advice"
                ? "نصيحة"
                : "مقالة"}
          </span>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>
              {new Date(blog.createdAt).toLocaleDateString(
                locale === "en" ? "en-US" : "ar-SA",
              )}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Eye size={14} />
            <span>{blog.viewCount}</span>
          </div>
        </div>
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold">
          {blog[locale].title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
          {blog[locale].content.substring(0, 120)}...
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {blog[locale].tags?.slice(0, 3)?.map((tag, index) => (
            <span
              key={index}
              className="rounded-full bg-primary/5 px-2 py-1 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/${locale}/blog/read/${blog.slug}`}
          className="inline-flex items-center gap-1 text-sm hover:underline"
        >
          <span>
            {locale === "en"
              ? `Read ${category}`
              : category === "Advice"
                ? "اقرأ النصيحة"
                : "اقرأ المقالة"}
          </span>
          {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </Link>
      </CardContent>
    </Card>
  );
}

export default function HowToPageClient({ blogs }: { blogs: Blog[] }) {
  const { locale } = useParams() as { locale: "en" | "ar" };
  const advices = blogs.filter((blog) => blog.category === "ADVICE");
  const articles = blogs.filter((blog) => blog.category === "ARTICLE");

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4">
        {advices.length > 0 && (
          <section>
            <div className="container mx-auto py-8 md:py-12">
              <h2 className="mb-8 text-3xl font-bold">
                {locale === "en" ? "DIY Advice & Tips" : "نصائح ومعلومات"}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {advices.map((advice) => (
                  <AdviceCard key={advice.id} blog={advice} category="Advice" />
                ))}
              </div>
            </div>
          </section>
        )}

        <section>
          <div className="container mx-auto py-8 md:py-12">
            <h2 className="mb-8 text-3xl font-bold">
              {locale === "en" ? "Helpful Articles" : "مقالات مفيدة"}
            </h2>
            {articles.length === 0 ? (
              <div className="rounded-lg bg-white p-12 text-center text-muted-foreground shadow-sm">
                {locale === "en"
                  ? "No articles available at the moment. Check back soon!"
                  : "لا توجد مقالات متاحة حاليًا. تحقق مرة أخرى قريبًا!"}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {articles.map((article) => (
                  <AdviceCard
                    key={article.id}
                    blog={article}
                    category="Article"
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
