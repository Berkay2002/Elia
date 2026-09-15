"use client";

import Image from "next/image";
import { ImageCarousel } from "@/components/ImageCarousel";

type ProjectGalleryProps = {
  images: string[];
  alt: string;
};

export function ProjectGallery({ images, alt }: ProjectGalleryProps) {
  const [cover, ...rest] = images;

  if (rest.length === 0) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image
          src={cover}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <ImageCarousel
      label="Projektbilder"
      images={images.map((image, index) => ({
        src: image,
        alt: index === 0 ? alt : `${alt}, bild ${index + 1}`,
      }))}
    />
  );
}
