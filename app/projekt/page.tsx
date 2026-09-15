import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getProjectCategoryLabel, projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/projekt",
  title: "Genomförda projekt | Renovering och bygg i Stockholm",
  description:
    "Se genomförda projekt av EA Bygg & Detalj: golv, altaner, staket, tak, tillbyggnad och lägenhetsrenovering i Vega, Haninge, Vaxholm, Lidingö och Storstockholm.",
  keywords: ["byggprojekt stockholm", "referensprojekt renovering stockholm"],
});

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Projekt", path: "/projekt" },
        ]}
        title="Genomförda projekt"
        lead="Riktiga projekt med riktiga bilder. Se hur vi arbetar med golv, altaner, staket, tak, tillbyggnad och renovering i hela Storstockholm."
      />

      <Reveal stagger className="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            data-reveal-item
            href={`/projekt/${project.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.gallery[0]}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium">
                  {getProjectCategoryLabel(project.category)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin weight="fill" className="size-3.5" />
                  {project.location}
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold tracking-tight">{project.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{project.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Se projekt <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </Reveal>

      <CtaBand />
    </main>
  );
}
