"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import type { Area } from "@/data/areas";

function searchable(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function AreaDirectory({ places }: { places: Pick<Area, "name" | "slug" | "parts">[] }) {
  const [query, setQuery] = useState("");
  const term = searchable(query);
  const matches = places.flatMap(({ name, slug, parts = [] }) => {
    if (searchable(name).includes(term)) return { name, slug, part: undefined };
    const part = parts.find((item) => searchable(item).includes(term));
    return part ? { name, slug, part } : [];
  });
  return (
    <section className="site-width pt-3 pb-12 md:pb-18 xl:pb-22">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
        <h2 className="section-title">Hitta ditt område</h2>
        <div className="relative w-full sm:max-w-sm">
          <MagnifyingGlass className="pointer-events-none absolute top-3.5 left-4 size-5" />
          <input inputMode="search" enterKeyHint="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Sök på ort eller kommun"
            placeholder="Sök på ort eller kommun" className="h-12 w-full rounded-lg border border-stone-300 px-12 placeholder-shown:pr-3 placeholder:text-stone-500 focus-visible:outline-2 focus-visible:outline-ink" />
          {query && <button aria-label="Rensa sökning" className="absolute top-0 right-0 grid size-12 cursor-pointer place-items-center" onClick={() => setQuery("")}><X size={20} /></button>}
        </div>
      </div>
      <p className="sr-only" role="status">{matches.length} {matches.length === 1 ? "område" : "områden"}</p>
      <ul className="grid gap-x-4 min-[360px]:grid-cols-2 sm:gap-x-9 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(({ name, slug, part }) => (
          <li key={slug}>
            <Link href={`/omraden/${slug}`} className="group flex items-center justify-between border-t border-stone-300 py-4 font-display text-base wrap-anywhere sm:py-5 sm:text-xl font-semibold tracking-tight hover:text-[#886039]">
              <span>{name}{part && <span className="block font-sans text-sm font-normal tracking-normal text-stone-600">{part}</span>}</span>
              <ArrowUpRight size={20} className="transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-7 text-stone-600">
        {matches.length === 0 ? "Vi hittar ingen ort med det namnet." : "Saknas din ort?"}{" "}
        <Link href="/kontakt" className="font-medium text-ink underline underline-offset-4">Fråga oss om vi kan ta oss an projektet.</Link>
      </p>
    </section>
  );
}
