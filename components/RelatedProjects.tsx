import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/data/projects";

export function RelatedProjects({
  projects,
  heading,
}: {
  projects: Project[];
  heading: string;
}) {
  if (projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <h2 className="font-display text-xl font-bold tracking-tight">{heading}</h2>
      <Reveal stagger className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            data-reveal-item
            href={`/projekt/${project.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.gallery[0]}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-medium text-muted-foreground">
                {project.location} · {project.year}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight">{project.title}</h3>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Se projekt <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
