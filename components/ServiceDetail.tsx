import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "@phosphor-icons/react/ssr";
import { AreaLinks } from "@/components/AreaLinks";
import { AudienceGuide } from "@/components/AudienceGuide";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ImageCarousel } from "@/components/ImageCarousel";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { QuoteLink } from "@/components/QuoteLink";
import { RelatedProjects } from "@/components/RelatedProjects";
import { FullReviews } from "@/components/FullReviews";
import { GoogleRatingBadge } from "@/components/Testimonials";
import { photoAlts } from "@/data/photos";
import { getProjectsByService } from "@/data/projects";
import type { Service } from "@/data/services";
import { buildServiceJsonLd } from "@/lib/seo";

type Props = {
  service: Service;
  title: string;
  scope: string[];
  planning: string;
  faqHeading: string;
  projectsHeading: string;
};

export function ServiceDetail({ service, title, scope, planning, faqHeading, projectsHeading }: Props) {
  const projects = getProjectsByService(service.slug);
  const photos = [{ src: service.image, alt: service.imageAlt }, ...(service.gallery ?? []).map((src) => ({ src, alt: photoAlts[src] }))];
  return (
    <main>
      <JsonLd data={buildServiceJsonLd(service)} />
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Tjänster", path: "/tjanster" },
          { name: service.title, path: `/tjanster/${service.slug}` },
        ]}
        title={title}
        lead={service.summary}
        visual={<ImageCarousel images={photos} label={service.title} />}
      >
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-7 sm:gap-x-6">
          <QuoteLink className="action-link max-sm:px-4">
            <span className="sm:hidden">Begär offert</span>
            <span className="hidden sm:inline">Begär kostnadsfri offert</span>
            <ArrowUpRight />
          </QuoteLink>
          <Link className="text-link max-sm:text-sm" href={projects.length ? "#projekt" : "/projekt"}>Se projekt {projects.length ? <ArrowDown /> : <ArrowUpRight />}</Link>
        </div>
      </PageHeader>

      <section className="site-width section-pad grid items-start gap-8 lg:grid-cols-2 lg:gap-[5vw]">
        <div>
          <h2 className="section-title">Det här kan vi hjälpa till med</h2>
          <ul className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
            {scope.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4 font-medium sm:text-lg">
                <Check className="size-5 shrink-0 text-[#896036]" weight="bold" />{item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-[#1d302d] p-7 text-white sm:p-10">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Inför ett platsbesök</h2>
          <p className="mt-4 leading-relaxed text-white/85">{planning}</p>
          <p className="mt-4 leading-relaxed text-white/85"><AudienceGuide part="advice" /></p>
          <QuoteLink className="text-link mt-5">Boka ett kostnadsfritt besök <ArrowUpRight /></QuoteLink>
        </div>
      </section>

      {projects.length > 0 && (
        <div id="projekt" className="scroll-mt-[var(--header-height)]">
          <RelatedProjects projects={projects} heading={projectsHeading} avoidImage={service.image} />
        </div>
      )}
      <Faq items={service.faqs} heading={faqHeading} />
      <div className="site-width flex flex-wrap items-center gap-x-6 border-t border-stone-200 py-6">
        <GoogleRatingBadge /><FullReviews current={0} />
      </div>
      <AreaLinks />
      <CtaBand />
    </main>
  );
}
