"use client";

import { startTransition, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProjectGrid } from "@/components/RelatedProjects";
import { projectCategories, projects } from "@/data/projects";

// Mix interiors and exterior work at the top of the page.
const featured = ["altan-arbete", "nytt-golv", "tillbyggnad-ingaro"];
const portfolio = [...projects].sort((a, b) => {
  const order = (slug: string) => featured.includes(slug) ? featured.indexOf(slug) : featured.length;
  return order(a.slug) - order(b.slug);
});

const filters = [
  { label: "Alla", value: null, matches: portfolio },
  ...projectCategories.map(({ value, label }) => ({
    value, label: value === "altan" ? "Altan" : label, matches: portfolio.filter(({ category }) => category === value),
  })),
].filter(({ matches }) => matches.length > 0);

function Browser({ type }: { type: string | null }) {
  const active = filters.find(({ value }) => value === type) ?? filters[0];
  const [pressed, setPressed] = useState(false);
  return (
    <section className="site-width pb-16 md:pb-24" aria-label="Projekt">
      <div className="mb-7 flex flex-wrap gap-x-6 sm:gap-x-8 lg:mb-10" role="group" aria-label="Filtrera projekt">
        {filters.map(({ value, label, matches }) => (
          <button
            type="button"
            key={label}
            aria-pressed={active.value === value}
            // The address keeps the choice, so going back from a project shows the same list.
            onClick={() => {
              window.history.replaceState(null, "", value ? `?typ=${value}` : "/projekt");
              startTransition(() => setPressed(true));
            }}
            className="group min-h-11 cursor-pointer text-stone-600 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-pressed:text-ink"
          >
            <span className="border-b-2 border-transparent pb-1 font-medium group-aria-pressed:border-ink">{label}</span>
            <span className="ml-1.5 text-sm tabular-nums" aria-hidden>{matches.length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{active.matches.length} projekt</p>
      <div key={active.label} className={pressed ? "animate-in fade-in-50 duration-200" : undefined}>
        <ProjectGrid projects={active.matches} listing />
      </div>
    </section>
  );
}

function BrowserFromAddress() {
  return <Browser type={useSearchParams().get("typ")} />;
}

// The page is built with the full list. Hide it when the address asks for another one, until that one is shown.
const hideFullList = `if (new URLSearchParams(location.search).get("typ")) document.currentScript.previousElementSibling.style.visibility = "hidden"`;

export function ProjectBrowser() {
  return (
    <Suspense fallback={<><Browser type={null} /><script dangerouslySetInnerHTML={{ __html: hideFullList }} /></>}>
      <BrowserFromAddress />
    </Suspense>
  );
}
