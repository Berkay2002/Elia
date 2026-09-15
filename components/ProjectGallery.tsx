"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
    <Carousel opts={{ loop: true }} className="w-full">
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={image}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={image}
                alt={index === 0 ? alt : `${alt}, bild ${index + 1}`}
                fill
                sizes="(min-width: 1200px) 616px, (min-width: 768px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-3 top-1/2 bg-background/85 backdrop-blur" />
      <CarouselNext className="right-3 top-1/2 bg-background/85 backdrop-blur" />
    </Carousel>
  );
}
