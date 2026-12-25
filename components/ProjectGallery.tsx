import { ImageCarousel } from "@/components/ImageCarousel";
import { photoAlts } from "@/data/photos";

export function ProjectGallery({ images }: { images: string[] }) {
  return <ImageCarousel label="Projektbilder" images={images.map((src) => ({ src, alt: photoAlts[src] }))} />;
}
