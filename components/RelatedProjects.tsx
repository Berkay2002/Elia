import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Images } from "@phosphor-icons/react/ssr";
import { ProjectLink } from "@/components/ProjectLink";
import type { Project } from "@/data/projects";

type ProjectPreview = Pick<Project, "gallery" | "imageAlt" | "slug" | "title" | "location" | "year" | "summary">;

const previewIndex: Record<string, number> = {
  "altan-arbete": 3,
  "tillbyggnad-ingaro": 2,
};

/** The photo that shows a project best. */
export function cover(project: ProjectPreview, avoid?: string) {
  const preferred = project.gallery[previewIndex[project.slug] ?? 0];
  if (preferred && preferred !== avoid) return preferred;
  return project.gallery.find((src) => src !== avoid) ?? project.gallery[0];
}

export function ProjectGrid({ projects, avoidImage, listing = false }: {
  projects: ProjectPreview[];
  avoidImage?: string;
  listing?: boolean;
}) {
  const Heading = listing ? "h2" : "h3";
  // On wider screens a project on its own has its text beside the photo.
  const alone = projects.length === 1;
  return (
    <div className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${projects.length > 2 ? "lg:grid-cols-3" : ""}`}>
      {projects.map((project, index) => (
        <ProjectLink key={project.slug} href={`/projekt/${project.slug}`} className={`group min-w-0 ${alone ? "grid gap-x-6 sm:col-span-2 sm:grid-cols-2 sm:items-end" : ""}`}>
          {/* The photo grows into the first photo of the project page. */}
          <ViewTransition name={`projekt-${project.slug}`} share={{ photo: "photo", default: "none" }} default="none">
            <div className="relative aspect-[5/4] overflow-hidden bg-stone-100">
              <Image
                src={cover(project, avoidImage)}
                alt={project.imageAlt}
                loading={listing && index === 0 ? "eager" : "lazy"}
                fill
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 90vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1.5 text-sm text-white">
                <Images size={17} />{project.gallery.length}<span className="sr-only">{project.gallery.length === 1 ? "bild" : "bilder"}</span>
              </span>
            </div>
          </ViewTransition>
          <div className={alone ? "lg:pl-[3vw]" : undefined}>
            <p className="mt-4 text-sm text-stone-600">{project.location} <span className="ml-2 inline-block">{project.year}</span></p>
            <Heading className="mt-1 font-display text-[1.4rem] leading-tight font-bold tracking-tight name-link [overflow-wrap:anywhere]">
              {project.title}
            </Heading>
            {alone && <p className="lead mt-3 max-sm:hidden">{project.summary}</p>}
          </div>
        </ProjectLink>
      ))}
    </div>
  );
}

export function RelatedProjects({ projects, heading, avoidImage }: {
  projects: Project[];
  heading: string;
  avoidImage?: string;
}) {
  if (!projects.length) return null;
  return (
    <section className="site-width section-pad border-t border-stone-200">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="section-title">{heading}</h2>
        <Link href="/projekt" className="text-link">Alla projekt</Link>
      </div>
      <ProjectGrid projects={projects} avoidImage={avoidImage} />
    </section>
  );
}
