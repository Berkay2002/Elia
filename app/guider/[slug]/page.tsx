import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedProjects } from "@/components/RelatedProjects";
import { getGuide, guides } from "@/data/guides";
import { getProject } from "@/data/projects";
import { getService } from "@/data/services";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return buildPageMetadata({
    path: `/guider/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    image: { url: guide.image.src, alt: guide.image.alt },
  });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = `/guider/${guide.slug}`;

  return (
    <main>
      <JsonLd data={buildArticleJsonLd({ path, title: guide.h1, description: guide.description, image: guide.image.src, modified: guide.checked })} />
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Guider", path: "/guider" },
          { name: guide.h1, path },
        ]}
        title={guide.h1}
        lead={guide.lead}
        visual={
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone-200 lg:aspect-[5/4]">
            <Image src={guide.image.src} alt={guide.image.alt} fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </div>
        }
      />

      <article className="site-width divide-y divide-stone-200">
        {guide.sections.map(({ heading, text, facts, list, link }) => (
          <section key={heading} className="grid gap-4 py-9 sm:py-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">{heading}</h2>
            <div className="max-w-2xl leading-relaxed text-stone-700 sm:text-lg">
              {text?.map((paragraph) => <p key={paragraph} className="mt-4 first:mt-0">{paragraph}</p>)}
              {facts && (
                <dl className="space-y-6 not-first:mt-6">
                  {facts.map((fact) => (
                    <div key={fact.title}>
                      <dt className="font-semibold text-ink">{fact.title}</dt>
                      <dd className="mt-1">{fact.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {list && (
                <ul className="list-disc space-y-2.5 pl-5 not-first:mt-4 marker:text-[#896036]">
                  {list.map((item) => <li key={item} className="pl-1">{item}</li>)}
                </ul>
              )}
              {link && <Link className="text-link mt-2 text-ink underline" href={link.href}>{link.label}</Link>}
            </div>
          </section>
        ))}
        <section className="grid gap-4 py-9 sm:py-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">Läs mer</h2>
          <div className="max-w-2xl">
            <ul>
              {guide.services.map((slug) => (
                <li key={slug}><Link className="text-link underline" href={`/tjanster/${slug}`}>{getService(slug).title}</Link></li>
              ))}
            </ul>
            <p className="mt-5 text-stone-700">
              Vi jämförde texten med källorna den{" "}
              <time dateTime={guide.checked}>{new Date(guide.checked).toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" })}</time>.
              {guide.localRules && " Kommunen eller föreningen kan svara på vad som gäller hos dig."}
            </p>
            <ul className="mt-2">
              {guide.sources.map(({ label, href }) => (
                <li key={href}><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
        </section>
      </article>
      <RelatedProjects projects={guide.projects.map((slug) => getProject(slug)!)} heading="Projekt vi genomfört" avoidImage={guide.image.src} />
      <CtaBand />
    </main>
  );
}
