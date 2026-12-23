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
  "Vill du jobba med snickeri och renovering i Storstockholm? Se lediga jobb hos EA Bygg & Detalj, läs om arbetet och skicka din ansökan.";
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
        crumbs={[{ name: "Hem", path: "/" }, { name: "Lediga jobb", path }]}
        title="Jobba hos EA Bygg & Detalj"
        lead="Hos oss kan du ena dagen passa in ett kök i en lägenhet och nästa dag bygga om ett kontor. Vi arbetar i hela Storstockholm, nära både kunder och kollegor."
        visual={<Image src="/images/snickarhyvel.webp" width={1100} height={733} sizes="(min-width:1024px) 42vw, 80vw" priority alt="" className="mx-auto w-4/5 max-w-md mix-blend-multiply max-sm:max-w-56" />}
      >
        <Link href="/om-oss" className="text-link mt-4">Lär känna oss <ArrowRight /></Link>
      </PageHeader>
      <section id="tjanster" aria-labelledby="open-roles-heading" className="site-width section-pad scroll-mt-[var(--header-height)]">
        <h2 id="open-roles-heading" className="section-title">Lediga jobb</h2>
        <div className="mt-8 divide-y divide-stone-300 border-y border-stone-300">
          {jobs.map((job) => (
            <Link key={job.slug} href={`/jobb/${job.slug}`} className="group grid items-center gap-5 py-8 lg:grid-cols-[1fr_1.5fr_auto] lg:gap-10">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight">{job.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-stone-700"><MapPin size={17} />{job.location}</p>
              </div>
              <p className="max-w-xl leading-relaxed text-stone-700">{job.summary}</p>
              <span className="action-link justify-self-start group-hover:bg-stone-700">Läs mer och ansök <ArrowRight /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
