import type { MetadataRoute } from "next";
import { areas } from "@/data/areas";
import { company } from "@/data/company";
import { guides } from "@/data/guides";
import { jobs } from "@/data/jobs";
import { projects } from "@/data/projects";
import { routeSeo } from "@/data/routes";
import { buildCanonical } from "@/lib/seo";

// No lastModified: the build time says nothing about when a page changed, and search engines ignore dates they cannot trust.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...routeSeo.map(({ path }) => path),
    "/omraden",
    ...areas.map(({ slug }) => `/omraden/${slug}`),
    "/projekt",
    "/guider",
    "/jobb",
    ...jobs.map(({ slug }) => `/jobb/${slug}`),
    "/cookies",
    "/integritetspolicy",
  ];

  return [
    ...paths.map((path) => ({ url: buildCanonical(path) })),
    ...projects.map(({ slug, gallery }) => ({
      url: buildCanonical(`/projekt/${slug}`),
      images: gallery.map((src) => `${company.domain}${src}`),
    })),
    ...guides.map(({ slug, checked }) => ({ url: buildCanonical(`/guider/${slug}`), lastModified: checked })),
  ];
}
