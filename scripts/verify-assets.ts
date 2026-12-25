import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { about } from "../data/about";
import { company } from "../data/company";
import { photoAlts } from "../data/photos";
import { projects } from "../data/projects";
import { services } from "../data/services";

const MIN_BYTES = 1024;

const allowlist = [
  "byggprocess-kvall.webp",
  "ritning-material.webp",
  "bathroom.jpg",
  "ea-logga-transparant.png",
  "eabyggdetalj.jpeg",
  "eabyggdetalj-loggo-transparent.png",
  "house.jpg",
  "house-construction.jpg",
  "livingroom.jpg",
  "cert.png",
];

function assertAsset(ref: string, context: string) {
  if (!ref.startsWith("/")) {
    throw new Error(`Image ref must be root-relative: ${ref} (${context})`);
  }
  const path = join(process.cwd(), "public", ref.slice(1));
  if (!existsSync(path)) {
    throw new Error(`Missing image on disk: ${ref} (${context})`);
  }
  if (statSync(path).size < MIN_BYTES) {
    throw new Error(`Image under ${MIN_BYTES} bytes: ${ref} (${context})`);
  }
}

function assertDescribed(ref: string, context: string) {
  assertAsset(ref, context);
  if (!photoAlts[ref]) {
    throw new Error(`Missing description in data/photos.ts: ${ref} (${context})`);
  }
}

for (const asset of allowlist) {
  const path = join(process.cwd(), "public", "images", asset);
  if (!existsSync(path) || statSync(path).size < MIN_BYTES) {
    throw new Error(`Missing or empty asset: ${asset}`);
  }
}
console.log(`Verified ${allowlist.length} image assets.`);

assertAsset(about.story.photo, "om-oss");

for (const ref of Object.values(company.assets)) {
  assertAsset(ref, "company.assets");
}

for (const service of services) {
  assertAsset(service.image, `service ${service.slug}`);
  for (const ref of service.gallery ?? []) assertDescribed(ref, `service ${service.slug}`);
}

let projectImages = 0;
for (const project of projects) {
  if (project.gallery.length === 0) {
    throw new Error(`Project without images: ${project.slug}`);
  }
  for (const ref of project.gallery) {
    assertDescribed(ref, `project ${project.slug}`);
    if (!ref.startsWith(`/images/projects/${project.slug}/`)) {
      throw new Error(`Project image outside convention folder: ${ref} (${project.slug})`);
    }
    projectImages += 1;
  }
}
console.log(`Verified referenced image assets and ${projectImages} project images.`);
