import { ImageCarousel } from "@/components/ImageCarousel";
import { cover } from "@/components/RelatedProjects";
import type { Project } from "@/data/projects";

export function ProjectGallery({ project }: { project: Project }) {
  // Open with the photo that led here.
  const first = cover(project);
  const images = [first, ...project.gallery.filter((src) => src !== first)];
  return (
    <ImageCarousel
      label="Projektbilder"
      transitionName={`projekt-${project.slug}`}
      images={images.map((src, index) => ({
        src,
        alt: index === 0 ? project.imageAlt : `${project.imageAlt}, bild ${index + 1}`,
      }))}
    />
  );
}
