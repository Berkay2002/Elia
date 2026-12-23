"use client";

import { useState } from "react";
import { ProjectGrid } from "@/components/RelatedProjects";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";

// Mix interiors and exterior work in the first row.
const featured = ["altan-arbete", "nytt-golv", "tillbyggnad-ingaro"];
const portfolio = [...projects].sort((a, b) => {
  const order = (slug: string) => featured.includes(slug) ? featured.indexOf(slug) : featured.length;
  return order(a.slug) - order(b.slug);
});

export function ProjectBrowser() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const matches = active === "all" ? portfolio : projects.filter((project) => project.category === active);
  const filters = [{ label: "Alla", value: "all" } as const, ...projectCategories];
  return (
    <section className="site-width pt-7 pb-16 md:pb-24" aria-label="Projekt">
      <div className="mb-7 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrera projekt">
        {filters.map(({ value, label }) => (
          <button type="button" key={value} aria-pressed={active === value} onClick={() => setActive(value)} className="filter-button max-sm:px-3">
            {value === "altan" ? "Altan" : label}
          </button>
        ))}
        <p className="ml-auto text-sm text-stone-600 max-lg:sr-only" aria-live="polite">{matches.length} projekt</p>
      </div>
      <ProjectGrid projects={matches} listing />
    </section>
  );
}
