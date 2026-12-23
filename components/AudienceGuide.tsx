"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Buildings, HouseLine, Storefront } from "@phosphor-icons/react";
import { audiences, forAudience, getAudience } from "@/data/audiences";
import { getService, services } from "@/data/services";
import Image from "next/image";

const icons = { privat: HouseLine, brf: Buildings, foretag: Storefront };

// Start with a typical job for each customer, keeping every service accessible.
const featured = {
  privat: getService("koksrenovering"),
  brf: getService("totalentreprenad"),
  foretag: getService("renovering-ombyggnad"),
};

type Audience = typeof audiences[number];
type Part = "selector" | "intro" | "services" | "advice";

function Guide({ part, audience }: { part: Part; audience: Audience }) {
  if (part === "advice") return <>{audience.advice}</>;
  if (part === "selector") return (
    <nav aria-label="Välj kundtyp" className="mt-5 grid grid-cols-[1.4fr_0.8fr_1fr] gap-2 sm:mt-6 sm:flex sm:flex-wrap">
      {audiences.map(({ key, label }) => {
        const Icon = icons[key];
        return (
          <Link key={key} href={forAudience("/tjanster", key)} scroll={false} replace
            aria-current={key === audience.key ? "page" : undefined}
            className="filter-button max-sm:px-1 max-[360px]:text-[13px] aria-[current=page]:border-brand aria-[current=page]:bg-brand aria-[current=page]:text-white">
            <Icon size={18} className="max-sm:hidden" />{label}
          </Link>
        );
      })}
    </nav>
  );
  if (part === "intro") return (
    <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 sm:p-9" aria-live="polite">
      <h2 className="font-display text-2xl font-bold tracking-tight [overflow-wrap:anywhere] sm:text-3xl">{audience.heading}</h2>
      <p className="mt-3 leading-relaxed text-stone-700">{audience.intro}</p>
      <Link href={forAudience("/kontakt", audience.key)} className="text-link mt-2 sm:mt-4">
        {audience.action} <ArrowUpRight />
      </Link>
    </div>
  );

  const first = featured[audience.key];
  const ordered = [first, ...services.filter((item) => item.slug !== first.slug)];
  return (
    <section className="site-width section-pad grid gap-x-6 gap-y-8 max-sm:pt-7 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3" aria-label="Alla tjänster">
      {ordered.map((service, index) => (
        <Link key={service.slug} href={forAudience(`/tjanster/${service.slug}`, audience.key)} className="group min-w-0">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone-100">
            <Image src={service.image} alt={service.imageAlt} fill loading={index === 0 ? "eager" : "lazy"} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
          </div>
          <h2 className="mt-3 flex items-start sm:mt-5 justify-between gap-3 font-display text-2xl leading-tight font-bold tracking-tight">
            {service.title} <ArrowUpRight className="mt-1 size-5 shrink-0" />
          </h2>
          <p className="mt-2 leading-relaxed text-stone-600">{service.summary}</p>
        </Link>
      ))}
    </section>
  );
}

function SelectedGuide({ part }: { part: Part }) {
  const params = useSearchParams();
  return <Guide part={part} audience={getAudience(params.get("kund"))} />;
}

export function AudienceGuide({ part }: { part: Part }) {
  return (
    <Suspense fallback={<Guide part={part} audience={audiences[0]} />}>
      <SelectedGuide part={part} />
    </Suspense>
  );
}
