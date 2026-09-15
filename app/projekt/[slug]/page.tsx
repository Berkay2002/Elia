import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Star } from "@phosphor-icons/react/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getArea } from "@/data/areas";
import { getProject, getProjectCategoryLabel, projects } from "@/data/projects";
import { getService } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const categoryLabel = getProjectCategoryLabel(project.category);
  return buildPageMetadata({
    path: `/projekt/${project.slug}`,
    title: project.title,
    description: project.summary,
    keywords: categoryLabel
      ? [`${categoryLabel.toLowerCase()} stockholm`, `byggprojekt ${project.location.toLowerCase()}`]
      : undefined,
    image: { url: project.gallery[0], alt: project.imageAlt },
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = project.serviceSlug ? getService(project.serviceSlug) : undefined;
  const area = project.areaSlug ? getArea(project.areaSlug) : undefined;
  const categoryLabel = getProjectCategoryLabel(project.category);
  // Related first: same category, then shared service or area. Ties keep
  // data order, so the section stays deterministic.
  const siblings = projects
    .filter((item) => item.slug !== project.slug)
    .map((item) => ({
      item,
      score:
        (item.category === project.category ? 4 : 0) +
        (item.serviceSlug !== undefined && item.serviceSlug === project.serviceSlug ? 2 : 0) +
        (item.areaSlug !== undefined && item.areaSlug === project.areaSlug ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((entry) => entry.item);

  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Projekt", path: "/projekt" },
          { name: project.title, path: `/projekt/${project.slug}` },
        ]}
        title={project.title}
        lead={project.summary}
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.4fr_1fr] md:px-6">
        <ProjectGallery images={project.gallery} alt={project.imageAlt} />
        <aside className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-bold">Om projektet</h2>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Kategori</dt>
              <dd className="font-medium">{categoryLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Ort</dt>
              <dd className="font-medium">{project.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">År</dt>
              <dd className="font-medium">{project.year}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 text-sm">
            {service ? (
              <Link href={`/tjanster/${service.slug}`} className="font-medium text-brand hover:underline">
                Tjänst: {service.title}
              </Link>
            ) : null}
            {area ? (
              <Link href={`/omraden/${area.slug}`} className="font-medium text-brand hover:underline">
                Område: {area.name}
              </Link>
            ) : null}
            <Link href="/kontakt" className="font-medium text-brand hover:underline">
              Begär offert för ett liknande projekt
            </Link>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 md:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight">Så genomfördes arbetet</h2>
        <div className="mt-6 flex flex-col gap-5 text-lg leading-8 text-muted-foreground">
          {project.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {project.testimonial ? (
          <figure className="mt-12 rounded-2xl border border-border bg-card p-7">
            <span className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} weight="fill" className="size-4" />
              ))}
            </span>
            <blockquote className="mt-4 text-lg leading-8">{project.testimonial.quote}</blockquote>
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {project.testimonial.author}
              {project.testimonial.context ? ` · ${project.testimonial.context}` : ""}
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <h2 className="font-display text-xl font-bold tracking-tight">Fler projekt</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {siblings.map((sibling) => (
            <Link
              key={sibling.slug}
              href={`/projekt/${sibling.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
            >
              <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={sibling.gallery[0]}
                  alt={sibling.imageAlt}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-1 flex-col">
                <span className="font-display font-bold tracking-tight">{sibling.title}</span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                  Se projekt{" "}
                  <ArrowUpRight weight="bold" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
