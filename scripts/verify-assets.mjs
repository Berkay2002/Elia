import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const assets = [
  "bathroom.jpg",
  "ea-logga-transparant.png",
  "eabyggdetalj.jpeg",
  "eabyggdetalj-loggo-transparent.png",
  "house.jpg",
  "house-construction.jpg",
  "livingroom.jpg",
  "cert.png",
];

const missing = assets.filter((asset) => {
  const path = join(process.cwd(), "public", "images", asset);
  return !existsSync(path) || statSync(path).size < 1024;
});

if (missing.length > 0) {
  console.error(`Missing or empty assets: ${missing.join(", ")}`);
  process.exit(1);
}

console.log(`Verified ${assets.length} image assets.`);
