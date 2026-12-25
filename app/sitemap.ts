import type { MetadataRoute } from "next";
import { areas } from "@/data/areas";
import { guides } from "@/data/guides";
import { jobs } from "@/data/jobs";
import { projects } from "@/data/projects";
import { routeSeo } from "@/data/routes";
import { buildCanonical } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const core: MetadataRoute.Sitemap = routeSeo.map((route) => ({
    url: buildCanonical(route.path),
    lastModified,
    changeFrequency: route.path === "/" ? "monthly" : "yearly",
    priority: route.path === "/" ? 1 : 0.8,
  }));

  const areaIndex: MetadataRoute.Sitemap = [
    {
      url: buildCanonical("/omraden"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const areaPages: MetadataRoute.Sitemap = areas.map((area) => ({
    url: buildCanonical(`/omraden/${area.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const jobPages: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: buildCanonical(`/jobb/${job.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const recruitment: MetadataRoute.Sitemap = [
    {
      url: buildCanonical("/jobb"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...jobPages,
  ];

  const projectPages: MetadataRoute.Sitemap = [
    {
      url: buildCanonical("/projekt"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projects.map((project) => ({
      url: buildCanonical(`/projekt/${project.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const guidePages: MetadataRoute.Sitemap = ["/guider", ...guides.map(({ slug }) => `/guider/${slug}`)].map((path) => ({
    url: buildCanonical(path),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...core, ...areaIndex, ...areaPages, ...recruitment, ...projectPages, ...guidePages,
    { url: buildCanonical("/cookies"), lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: buildCanonical("/integritetspolicy"), lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
