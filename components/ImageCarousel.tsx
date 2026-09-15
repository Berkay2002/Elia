"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export type CarouselImage = {
  src: string;
  alt: string;
};

type ImageCarouselProps = {
  images: CarouselImage[];
  label?: string;
  autoPlay?: boolean;
  intervalMs?: number;
};

export function ImageCarousel({
  images,
  label = "Bildkarusell",
  autoPlay = false,
  intervalMs = 5000,
}: ImageCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [thumbnailApi, setThumbnailApi] = useState<CarouselApi>();
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api || !autoPlay || isPaused) return;

    const interval = window.setInterval(() => {
      api.scrollNext();
    }, intervalMs);

    return () => window.clearInterval(interval);
  }, [api, autoPlay, intervalMs, isPaused]);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    thumbnailApi?.scrollTo(selectedIndex);
  }, [thumbnailApi, selectedIndex]);

  const showThumbnailControls = images.length > 3;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <Carousel
        orientation="horizontal"
        opts={{ loop: true }}
        setApi={setApi}
        aria-label={label}
      >
        <CarouselContent>
          {images.map((image) => (
            <CarouselItem key={image.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-3 top-1/2 bg-background/85 backdrop-blur" />
            <CarouselNext className="right-3 top-1/2 bg-background/85 backdrop-blur" />
          </>
        )}
      </Carousel>
      <Carousel
        orientation="horizontal"
        opts={{ align: "start", containScroll: "trimSnaps", dragFree: true }}
        setApi={setThumbnailApi}
        className="mt-3"
        aria-label={`${label} förhandsvisningar`}
      >
        <CarouselContent className="-ml-2">
          {images.map((image, index) => (
            <CarouselItem key={image.src} className="basis-auto pl-2">
              <button
                type="button"
                aria-label={`Visa bild ${index + 1}`}
                aria-current={selectedIndex === index ? "true" : undefined}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "relative block w-20 overflow-hidden rounded-lg border-2 transition-[border-color,filter,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 sm:w-24",
                  selectedIndex === index
                    ? "border-brand opacity-100"
                    : "border-transparent grayscale opacity-60 hover:grayscale-0 hover:opacity-90",
                )}
              >
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </span>
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        {showThumbnailControls && (
          <>
            <CarouselPrevious className="left-1 top-1/2 size-7 bg-background/90 backdrop-blur" />
            <CarouselNext className="right-1 top-1/2 size-7 bg-background/90 backdrop-blur" />
          </>
        )}
      </Carousel>
    </div>
  );
}
