import { company } from "../data/company";
import { routeSeo } from "../data/routes";
import { services } from "../data/services";
import { jobs } from "../data/jobs";

const expectedRoutes = [
  "/",
  "/tjanster",
  "/tjanster/renovering-ombyggnad",
  "/tjanster/totalentreprenad",
  "/tjanster/badrumsrenovering",
  "/tjanster/koksrenovering",
  "/tjanster/golvlaggning",
  "/tjanster/altan-staket-uteplats",
  "/om-oss",
  "/kontakt",
];

for (const route of expectedRoutes) {
  if (!routeSeo.some((item) => item.path === route)) {
    throw new Error(`Missing route SEO entry: ${route}`);
  }
}

if (company.legalName !== "EA Bygg & Detalj AB") {
  throw new Error("Legal name mismatch");
}

if (!company.serviceAreas.includes("Stockholm söderort")) {
  throw new Error("Swedish service-area term missing");
}

const titles = new Set(routeSeo.map((route) => route.title));
if (titles.size !== routeSeo.length) {
  throw new Error("Duplicate route SEO titles detected");
}

const jobSlugs = new Set<string>();
for (const job of jobs) {
  if (!job.slug || !job.title || !job.location || !job.workType || !job.summary) {
    throw new Error(`Incomplete job listing: ${job.slug || "missing slug"}`);
  }
  if (jobSlugs.has(job.slug)) {
    throw new Error(`Duplicate job slug: ${job.slug}`);
  }
  jobSlugs.add(job.slug);
}

for (const service of services) {
  if (service.faqs.length < 2) {
    throw new Error(`Missing FAQ depth for ${service.slug}`);
  }
}

console.log("Content data verified.");
