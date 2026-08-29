import { company } from "../data/company";
import { routeSeo } from "../data/routes";
import { services } from "../data/services";
import { jobs } from "../data/jobs";

const expectedRoutes = [
  "/",
  "/tjanster",
  "/tjanster/renovering-ombyggnad",
  "/tjanster/totalentreprenad",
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

if (!jobs.some((job) => job.slug === "snickare-stockholm")) {
  throw new Error("Published carpenter role missing from jobs index");
}

for (const service of services) {
  if (service.faqs.length < 2) {
    throw new Error(`Missing FAQ depth for ${service.slug}`);
  }
}

console.log("Content data verified.");
