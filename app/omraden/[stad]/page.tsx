import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { AreaLinks } from "@/components/AreaLinks";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedProjects } from "@/components/RelatedProjects";
import { areas, getArea } from "@/data/areas";
import { getProjectsByArea } from "@/data/projects";
import { services } from "@/data/services";
import { buildAreaServiceJsonLd, buildPageMetadata } from "@/lib/seo";

type Params = { stad: string };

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
  return buildPageMetadata({
    path: `/omraden/${area.slug}`,
    title: `Byggföretag i ${area.name} | Renovering och totalentreprenad`,
    description: `${area.tagline}. EA Bygg & Detalj hjälper dig med renovering, ombyggnad och totalentreprenad i ${area.name}. Begär en kostnadsfri offert.`,
    keywords: [
      `byggföretag ${name}`,
      `renovering ${name}`,
      `totalentreprenad ${name}`,
      `hantverkare ${name}`,
    ],
  });
}

export default async function AreaPage({ params }: { params: Promise<Params> }) {
  const { stad } = await params;
  const area = getArea(stad);
  if (!area) notFound();

  return (
    <main>
      <JsonLd
        data={buildAreaServiceJsonLd({
          name: `Bygg och renovering i ${area.name}`,
          description: area.tagline,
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
        title={`Byggföretag i ${area.name}`}
        lead={area.intro}
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.4fr_1fr] md:px-6">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Renovering och bygg i {area.name}</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">{area.context}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {area.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm">
                <CheckCircle weight="fill" className="mt-0.5 size-5 shrink-0 text-brand" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-bold">Tjänster i {area.name}</h2>
          <ul className="mt-4 flex flex-col gap-4 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/tjanster/${service.slug}`} className="font-medium text-brand hover:underline">
                  {service.title}
                </Link>
                <p className="mt-1 text-muted-foreground">{service.summary}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <RelatedProjects
        projects={getProjectsByArea(area.slug)}
        heading={`Projekt vi genomfört i ${area.name}`}
      />
      <Faq items={area.faqs} heading={`Vanliga frågor om bygg i ${area.name}`} />
      <AreaLinks heading="Vi bygger även i" exclude={area.slug} />
      <CtaBand />
    </main>
  );
}
