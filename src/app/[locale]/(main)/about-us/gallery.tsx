"use client";
import Image from "next/image";

export default function ImageGallerySection({
  title,
  images,
}: {
  title: string;
  images: {
    src: string;
    alt: string;
    description: string;
  }[];
}) {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[1px] bg-card"
            >
              <div className="overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={466}
                  className="h-48 w-full object-cover transition-all duration-300 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <p className="text-lg font-semibold">{image.alt}</p>
                <p className="text-muted-foreground">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
