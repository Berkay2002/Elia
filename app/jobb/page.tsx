import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "@phosphor-icons/react/ssr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { company } from "@/data/company";
import { jobs } from "@/data/jobs";
import { buildCanonical } from "@/lib/seo";

const path = "/jobb";
const title = "Lediga jobb";
const description =
  "Se lediga jobb hos EA Bygg & Detalj i Stockholm. Här publicerar vi aktuella tjänster inom bygg, renovering och snickeri i Storstockholm.";
const isVercelPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: buildCanonical(path) },
  robots: isVercelPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: `${title} hos ${company.displayName}`,
    description,
    url: buildCanonical(path),
    siteName: company.displayName,
    locale: "sv_SE",
    type: "website",
    images: [
      {
        url: company.assets.construction,
        alt: `Lediga jobb hos ${company.displayName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} hos ${company.displayName}`,
    description,
    images: [company.assets.construction],
  },
};

export default function JobsPage() {
  return (
    <main className="bg-[#f2f5f4] text-[#101718]">
      <header className="border-b border-black/10">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 md:px-6 md:pb-20 md:pt-10">
          <Breadcrumbs
            items={[
              { name: "Hem", path: "/" },
              { name: "Lediga jobb", path },
            ]}
          />
          <p className="mt-10 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0877bd]">
            Karriär
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em]">
            Lediga jobb hos
            <br />
            <span className="text-[#0877bd]">EA Bygg & Detalj.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#506063] sm:text-xl">
            Här hittar du våra aktuella tjänster. Vi söker människor som tar
            ansvar, bryr sig om detaljerna och vill göra ett bra jobb
            tillsammans.
          </p>
        </div>
      </header>

      <section aria-labelledby="open-roles-heading" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0877bd]">
              Just nu
            </p>
            <h2 id="open-roles-heading" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Öppna tjänster
            </h2>
          </div>
          <p className="font-mono text-xs text-[#6b7778]">
            {jobs.length} {jobs.length === 1 ? "tjänst" : "tjänster"}
          </p>
        </div>

        <div className="grid gap-6">
          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/jobb/${job.slug}`}
              className="group grid overflow-hidden border border-black/10 bg-white transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0877bd] lg:grid-cols-[0.82fr_1.18fr]"
            >
              <div className="relative min-h-72 overflow-hidden bg-[#111719] lg:min-h-[440px]">
                <Image
                  src={company.assets.construction}
                  alt="Fasadrenovering med byggställning i Storstockholm"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur sm:left-7 sm:top-7">
                  Vi söker dig
                </span>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-14">
                <div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#697576]">
                    <span>{job.area}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin weight="fill" className="text-[#0877bd]" />
                      {job.location}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-5xl font-extrabold tracking-[-0.045em] sm:text-6xl">
                    {job.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-[#586566]">
                    {job.summary}
                  </p>
                </div>
                <span className="mt-12 inline-flex items-center gap-2 self-start border-b border-[#0877bd] pb-1 font-semibold text-[#0877bd]">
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
