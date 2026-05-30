// Generates PWA icon set from the EA logo using sharp.
// Run: node scripts/generate-pwa-icons.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = join(root, "public/images/ea-logga-transparant.png");
const OUT = join(root, "public/icons");

const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

// Render the logo centered on a white square with the given padding ratio
// (fraction of the canvas reserved as empty margin on each side).
async function renderIcon(size, paddingRatio, outFile) {
  const inner = Math.round(size * (1 - paddingRatio * 2));
  const logo = await sharp(SOURCE)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp({
    create: { width: size, height: size, channels: 4, background: WHITE },
  })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toFile(join(OUT, outFile));

  console.log(`  ${outFile}  (${size}x${size})`);
}

await mkdir(OUT, { recursive: true });
console.log("Generating PWA icons from EA logo:");

// Standard "any" icons — light padding so the mark reads large.
await renderIcon(192, 0.1, "icon-192.png");
await renderIcon(512, 0.1, "icon-512.png");

// Maskable — ~20% safe zone so Android adaptive masks never clip the mark.
await renderIcon(512, 0.2, "icon-maskable-512.png");

// Apple touch icon — iOS rounds corners itself; needs opaque background.
await renderIcon(180, 0.12, "apple-touch-icon.png");

// Favicons.
await renderIcon(32, 0.06, "favicon-32.png");
await renderIcon(16, 0.06, "favicon-16.png");

console.log("Done.");
