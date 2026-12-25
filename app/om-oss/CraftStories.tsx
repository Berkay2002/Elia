"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react";

const stories = [
  {
    label: "Trappan",
    title: "En altan i flera nivåer",
    src: "/images/projects/altan-arbete/04.jpg",
    alt: "Breda trappsteg i trä som följer altanens vinklar",
    slug: "altan-arbete",
    text: "Tomten sluttar intill huset. För att ta upp höjdskillnaden byggde vi breda trappsteg som följer altanens vinklar. Titta på hur brädorna möts i hörnen.",
  },
  {
    label: "Golvet",
    title: "Där parketten möter väggen",
    src: "/images/projects/parkett-och-golvsockling/01.jpg",
    alt: "Parkettgolv med vita socklar mot en mörk vägg",
    slug: "parkett-och-golvsockling",
    text: "Mot en mörk vägg syns minsta glipa längs en vit sockel. Här jämnade vi först ut underlaget, lade parketten och passade sedan in socklarna mot väggar och dörrkarmar.",
  },
  {
    label: "Vinden",
    title: "Plats för förvaring under snedtaket",
    src: "/images/projects/vind-till-sovrum-lidingo/02.jpg",
    alt: "Byråstommar inbyggda under takfönstren på en vind på Lidingö",
    slug: "vind-till-sovrum-lidingo",
    text: "När vinden på Lidingö skulle bli sovrum behövdes också förvaring. Vi byggde byråer på plats under snedtaket. På bilden står stommarna klara, men lådorna saknas än.",
  },
];

export function CraftStories() {
  const [active, setActive] = useState(0);
  const story = stories[active];

  return (
    <section id="detaljer" className="scroll-mt-[var(--header-height)] bg-[#1d302d] text-white" aria-labelledby="craft-heading">
      <div className="site-width section-pad grid items-center gap-7 lg:grid-cols-[1.12fr_1fr] lg:gap-x-[6vw]">
        <div className="lg:col-start-2 lg:self-end">
          <h2 className="section-title" id="craft-heading">Titta lite närmare</h2>
          <div className="mt-6 flex justify-between gap-4 sm:justify-start border-b border-white/25 sm:gap-9" role="group" aria-label="Välj en detalj">
            {stories.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className="-mb-px min-h-12 cursor-pointer border-b-2 border-transparent text-sm font-medium text-white/75 hover:text-white aria-pressed:border-[#efca91] aria-pressed:text-white sm:text-base"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="relative aspect-[5/4] bg-black/15 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          {stories.map(({ src, alt }, index) => (
            <Image key={src} src={src} alt={alt} aria-hidden={index !== active} fill sizes="(min-width:1024px) 48vw, 90vw"
              className={`object-cover transition-opacity duration-300 ease-out motion-reduce:transition-none ${index === active ? "" : "opacity-0"}`} />
          ))}
        </div>
        <div className="lg:col-start-2 lg:self-start">
          <div aria-live="polite" aria-atomic="true">
            <div key={active} className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
              <h3 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{story.title}</h3>
              <p className="mt-4 max-w-lg leading-relaxed text-pretty text-white/85 sm:text-lg">{story.text}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-7">
            <Link href={`/projekt/${story.slug}`} className="text-link">Se projektet <ArrowUpRight /></Link>
            <Link href="/projekt" className="text-link text-white/80">Alla projekt <ArrowRight /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
