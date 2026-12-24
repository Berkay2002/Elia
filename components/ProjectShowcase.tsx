import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { getProject, projects } from "@/data/projects";

// Photos that the service cards above do not use. The altan photo has black bars
// above and below a square image, so its frame must never be taller than wide.
const featured = [
  { slug: "altan-arbete", photo: 1 },
  { slug: "parkett-och-golvsockling", photo: 0 },
  { slug: "tillbyggnad-ingaro", photo: 4 },
];

export function ProjectShowcase() {
  return (
    <section aria-labelledby="projects-title" className="bg-ink text-ink-foreground">
      <div className="site-width section-pad">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-9">
          <h2 id="projects-title" className="section-title">Genomförda projekt</h2>
          <Link href="/projekt" className="text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Se alla {projects.length} projekt <ArrowUpRight /></Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          {featured.map(({ slug, photo }, index) => {
            const project = getProject(slug)!;
            const lead = index === 0;
            return (
              <Link
                key={slug}
                href={`/projekt/${slug}`}
                className={`group flex min-w-0 flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${lead ? "col-span-2 lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}`}
              >
                <div className={`relative overflow-hidden rounded-xl bg-white/10 ${lead ? "aspect-square sm:aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-square sm:aspect-[4/3] lg:aspect-video"}`}>
                  <Image
                    src={project.gallery[photo]}
                    alt={project.imageAlt}
                    fill
                    sizes={lead ? "(min-width: 1024px) 55vw, 90vw" : "(min-width: 1024px) 38vw, 45vw"}
                    className={`object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 ${lead ? "" : "object-[50%_25%]"}`}
                  />
                </div>
                <p className="mt-3 text-sm text-ink-muted max-[360px]:text-xs sm:mt-4">{project.location} · {project.year}</p>
                <h3 className={`mt-1 font-display leading-tight font-bold tracking-tight underline-offset-4 [overflow-wrap:anywhere] group-hover:underline ${lead ? "text-[1.4rem]" : "text-[1.0625rem] sm:text-[1.4rem]"}`}>
                  {project.title}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
