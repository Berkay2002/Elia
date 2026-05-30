import { routeSeo } from "../data/routes";
import { buildCanonical, buildLocalBusinessJsonLd, buildMetadata } from "../lib/seo";

for (const route of routeSeo) {
  const metadata = buildMetadata(route);
  if (metadata.alternates?.canonical !== buildCanonical(route.path)) {
    throw new Error(`Canonical mismatch for ${route.path}`);
  }
  if (!metadata.description || metadata.description.length < 120) {
    throw new Error(`Description too short for ${route.path}`);
  }
}

const business = buildLocalBusinessJsonLd();
if (business["@type"] !== "HomeAndConstructionBusiness") {
  throw new Error("Business schema type mismatch");
}

console.log("SEO data verified.");
