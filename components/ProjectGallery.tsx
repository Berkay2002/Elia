import { ImageCarousel } from "@/components/ImageCarousel";

export function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
  return (
    <ImageCarousel
      label="Projektbilder"
      images={images.map((src, index) => ({
        src,
        alt: index === 0 ? alt : `${alt}, bild ${index + 1}`,
      }))}
    />
  );
}
