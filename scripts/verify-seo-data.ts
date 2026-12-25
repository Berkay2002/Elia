import { getGuide } from "../data/guides";
import { projects } from "../data/projects";
import { routeSeo } from "../data/routes";
import { buildCanonical, buildLocalBusinessJsonLd, buildMetadata } from "../lib/seo";

for (const route of routeSeo) {
  const canonical = buildCanonical(route.path);
  const metadata = buildMetadata(route);
  if (!canonical.startsWith("https://www.eabyggdetalj.se/")) {
    throw new Error(`Canonical must use www domain for ${route.path}`);
  }
  if (metadata.alternates?.canonical !== canonical) {
    throw new Error(`Canonical mismatch for ${route.path}`);
  }
  if (!metadata.openGraph || String(metadata.openGraph.url) !== canonical) {
    throw new Error(`Open Graph URL mismatch for ${route.path}`);
  }
  if (!metadata.twitter) {
    throw new Error(`Twitter metadata missing for ${route.path}`);
  }
  if (!metadata.description || metadata.description.length < 120) {
    throw new Error(`Description too short for ${route.path}`);
  }
}

for (const { slug, guideSlug } of projects) {
  if (guideSlug && !getGuide(guideSlug)) {
    throw new Error(`Unknown guide on project ${slug}: ${guideSlug}`);
  }
}

const business = buildLocalBusinessJsonLd();
if (business["@type"] !== "HomeAndConstructionBusiness") {
  throw new Error("Business schema type mismatch");
}

console.log("SEO data verified.");
