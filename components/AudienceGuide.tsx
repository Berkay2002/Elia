"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react";
import { audiences, forAudience, getAudience } from "@/data/audiences";
import { getService, services } from "@/data/services";
import Image from "next/image";

// Start with a typical job for each customer, keeping every service accessible.
const featured = {
  privat: getService("koksrenovering"),
  brf: getService("totalentreprenad"),
  foretag: getService("renovering-ombyggnad"),
};

type Audience = typeof audiences[number];
type Part = "intro" | "services" | "advice";

function Guide({ part, audience }: { part: Part; audience: Audience }) {
  if (part === "advice") return <>{audience.advice}</>;
  if (part === "intro") return (
    <>
      <nav aria-label="Välj kundtyp" className="flex gap-6 border-b border-stone-300 sm:gap-9">
        {audiences.map(({ key, label }) => (
          <Link key={key} href={forAudience("/tjanster", key)} scroll={false} replace
            aria-current={key === audience.key ? "page" : undefined}
            className="-mb-px inline-flex min-h-12 items-center border-b-2 border-transparent font-medium text-stone-600 hover:text-ink aria-[current=page]:border-ink aria-[current=page]:text-ink">
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-5" aria-live="polite">
        <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{audience.heading}</h2>
        <p className="mt-2 leading-relaxed text-pretty text-stone-700">{audience.intro}</p>
        <Link href={forAudience("/kontakt", audience.key)} className="text-link mt-2">
          {audience.action} <ArrowUpRight />
        </Link>
      </div>
    </>
  );

  const first = featured[audience.key];
  const ordered = [first, ...services.filter((item) => item.slug !== first.slug)];
  return (
    <section className="site-width section-pad grid gap-x-6 gap-y-8 pt-7 md:pt-4 xl:pt-4 sm:gap-y-10 sm:grid-cols-2 xl:grid-cols-4" aria-label="Alla tjänster">
      {ordered.map((service, index) => (
        <Link key={service.slug} href={forAudience(`/tjanster/${service.slug}`, audience.key)} className="group min-w-0">
          <div className="relative aspect-[3/2] overflow-hidden bg-stone-100">
            <Image src={service.image} alt={service.imageAlt} fill loading={index === 0 ? "eager" : "lazy"} sizes="(min-width:1280px) 23vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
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
