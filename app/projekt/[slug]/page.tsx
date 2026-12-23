import type { Metadata } from "next";
import { RelatedProjects } from "@/components/RelatedProjects";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react/ssr";
import { StarRow } from "@/components/Testimonials";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
      <header className="paper">
        <div className="site-width pt-3 pb-7 sm:py-8 lg:pb-16">
          <Breadcrumbs items={[
            { name: "Hem", path: "/" },
            { name: "Projekt", path: "/projekt" },
            { name: project.title, path: `/projekt/${project.slug}` },
          ]} />
          <div className="mt-2 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 lg:mt-10 lg:grid-cols-[1.2fr_1fr] lg:gap-x-[5vw] lg:gap-y-0">
            <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
              <p className="flex flex-wrap items-center gap-1.5 text-xs text-stone-700 sm:gap-2 sm:text-sm">
                <MapPin size={18} />
                {area ? <Link className="underline underline-offset-4" href={`/omraden/${area.slug}`}>{project.location}</Link> : project.location}
                <span>·</span> {categoryLabel} <span>·</span> {project.year}
              </p>
              <h1 className="page-title mt-3 sm:mt-5 lg:text-[min(3.65vw,3.8rem)]">{project.title}</h1>
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
              <ProjectGallery images={project.gallery} alt={project.imageAlt} />
            </div>
            <div className="lg:col-start-2 lg:row-start-2 lg:self-start">
              <p className="lead lg:mt-5">{project.summary}</p>
              <Link href={service ? `/kontakt?tjanst=${service.slug}` : "/kontakt"} className="action-link mt-5 max-sm:w-full sm:mt-7">
                Offert på liknande jobb <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </header>
      <section className="site-width section-pad grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="section-title">Så gick arbetet till</h2>
          {service && <Link className="text-link mt-3" href={`/tjanster/${service.slug}`}>{service.title} <ArrowUpRight /></Link>}
        </div>
        <div className="max-w-2xl space-y-5 leading-relaxed text-stone-700 sm:text-lg">
          {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {project.testimonial && (
            <figure className="mt-8 border-t border-stone-200 pt-8">
              <StarRow />
              <blockquote className="mt-4 font-serif text-2xl text-ink">”{project.testimonial.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                {project.testimonial.author}
                {project.testimonial.context && ` · ${project.testimonial.context}`}
              </figcaption>
            </figure>
          )}
        </div>
      </section>
      <RelatedProjects projects={siblings} heading="Fler projekt" />
    </main>
  );
}
