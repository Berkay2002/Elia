import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/ssr";
import { AreaLinks } from "@/components/AreaLinks";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ProjectPhoto } from "@/components/PhotoCredit";
import { cover, RelatedProjects } from "@/components/RelatedProjects";
import { areas, getArea } from "@/data/areas";
import { getProject, getProjectsByArea } from "@/data/projects";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { buildAreaServiceJsonLd, buildPageMetadata } from "@/lib/seo";

type Params = { stad: string };

// Projects whose photo works best alone at the top of a page.
const showpieces = ["altan-arbete", "nytt-golv", "parkett-och-golvsockling", "takrenovering-lidingo"];

function areaPhrase(area: { slug: string; name: string }) {
  return `${["lidingo", "varmdo"].includes(area.slug) ? "på" : "i"} ${area.name}`;
}

export function generateStaticParams() {
  return areas.map((area) => ({ stad: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { stad } = await params;
  const area = getArea(stad);
  if (!area) return {};
  const name = area.name.toLowerCase();
  const metadata = buildPageMetadata({
    path: `/omraden/${area.slug}`,
    title: area.title,
    description: area.intro,
    keywords: [
      `byggföretag ${name}`,
      `renovering ${name}`,
      `totalentreprenad ${name}`,
      `hantverkare ${name}`,
    ],
  });
  return { ...metadata, title: { absolute: area.title } };
}

export default async function AreaPage({ params }: { params: Promise<Params> }) {
  const { stad } = await params;
  const area = getArea(stad);
  if (!area) notFound();
  const local = getProjectsByArea(area.slug);
  const projects = [...local, ...(area.projects ?? []).map((slug) => getProject(slug)!)];
  const projectsHeading = local.length === 0 ? "Några av våra projekt"
    : local.length === projects.length ? `Projekt vi genomfört ${areaPhrase(area)}`
    : `Projekt ${areaPhrase(area)} och i närheten`;
  const pool = local.length ? local : projects;
  const shown = pool.find(({ slug }) => showpieces.includes(slug)) ?? pool[0];
  const photo = cover(shown);

  return (
    <main>
      <JsonLd
        data={buildAreaServiceJsonLd({
          name: `Bygg och renovering ${areaPhrase(area)}`,
          description: area.intro,
          path: `/omraden/${area.slug}`,
          areaName: area.name,
        })}
      />
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Områden", path: "/omraden" },
          { name: area.name, path: `/omraden/${area.slug}` },
        ]}
        title={area.heading ?? `Byggföretag ${areaPhrase(area)}`}
        lead={area.intro}
        visual={<ProjectPhoto slug={shown.slug} src={photo} alt={shown.imageAlt} />}
      >
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-7 sm:gap-x-6">
          <Link className="action-link max-sm:px-3" href="/kontakt">Begär offert <ArrowUpRight /></Link>
          <a className="text-link max-sm:text-sm" href={company.phoneHref}><Phone />{company.phone}</a>
        </div>
      </PageHeader>

      <section className="site-width pt-6 sm:pt-8" aria-labelledby="examples-title">
        <h2 id="examples-title" className="font-display text-xl font-bold tracking-tight">Exempel på arbeten</h2>
        <ul className="mt-4 grid border-t border-stone-300 max-md:divide-y max-md:divide-stone-200 md:grid-cols-3 md:gap-x-8">
          {area.highlights.map((item) => <li key={item} className="py-3 leading-relaxed md:pt-4">{item}</li>)}
        </ul>
      </section>

      <section className="site-width section-pad grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="section-title">Renovera {areaPhrase(area)}</h2>
          <p className="lead mt-5">{area.context}</p>
          <Link href="/tjanster" className="text-link mt-4">Se alla tjänster <ArrowUpRight /></Link>
        </div>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {services.map((service) => (
            <Link key={service.slug} href={`/tjanster/${service.slug}`} className="group flex items-center gap-3 border-t border-stone-200 py-4 font-medium">
              <span className="relative size-14 shrink-0 overflow-hidden">
                <Image src={service.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="flex-1 [overflow-wrap:anywhere]">{service.title}</span>
              <ArrowUpRight size={18} className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
      <RelatedProjects projects={projects} heading={projectsHeading} avoidImage={photo} />
      <Faq items={area.faqs} heading={`Frågor om renovering ${areaPhrase(area)}`} />
      <AreaLinks heading="Fler områden där vi bygger" exclude={area.slug} />
      <CtaBand title={`Planerar du ett projekt ${areaPhrase(area)}?`} />
    </main>
  );
}
