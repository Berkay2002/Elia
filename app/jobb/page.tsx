import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";
import { jobs } from "@/data/jobs";
import { buildRecruitmentMetadata } from "@/lib/seo";

const path = "/jobb";
const title = "Lediga jobb";
const description =
  "Se lediga jobb hos EA Bygg & Detalj i Stockholm. Här publicerar vi aktuella tjänster inom bygg, renovering och snickeri i Storstockholm.";
export const metadata: Metadata = buildRecruitmentMetadata({
  path,
  title,
  description,
  socialTitle: `${title} hos ${company.displayName}`,
  image: {
    url: company.assets.construction,
    alt: `Lediga jobb hos ${company.displayName}`,
  },
});

export default function JobsPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Lediga jobb", path },
        ]}
        title="Lediga jobb hos EA Bygg & Detalj"
        lead="Här hittar du våra aktuella tjänster. Vi söker människor som tar ansvar, bryr sig om detaljerna och vill göra ett bra jobb tillsammans."
      />

      <section aria-labelledby="open-roles-heading" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Just nu
            </p>
            <h2 id="open-roles-heading" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Öppna tjänster
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {jobs.length} {jobs.length === 1 ? "tjänst" : "tjänster"}
          </p>
        </div>

        <div className="grid gap-6">
          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/jobb/${job.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:grid-cols-[0.82fr_1.18fr]"
            >
              <div className="relative min-h-72 overflow-hidden bg-ink lg:min-h-[420px]">
                <Image
                  src={company.assets.construction}
                  alt="Fasadrenovering med byggställning i Storstockholm"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-xl border border-ink-border bg-ink/80 px-4 py-2 text-xs font-medium text-ink-foreground backdrop-blur sm:left-7 sm:top-7">
                  Vi söker dig
                </span>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-14">
                <div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                    <span>{job.workType}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin weight="fill" className="text-brand" />
                      {job.location}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    {job.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                    {job.summary}
                  </p>
                </div>
                <span className="mt-12 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand">
                  Läs om tjänsten
                  <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
