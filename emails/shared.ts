import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Replace in one pass so a customer's own {{...}} or dollar signs stay literal.
export function render(source: string, values: Record<string, string>) {
  return source.replace(/\{\{([A-Z]+)\}\}/g, (_, key: string) => {
    if (!Object.hasOwn(values, key)) throw new Error(`Unknown email field ${key}`);
    return values[key];
  });
}

async function loadLogo() {
  const logo = await readFile(path.join(process.cwd(), "public/images/ea-logga-transparant.png"));
  const content = await sharp(logo).resize(114).png().toBuffer();
  return { filename: "ea.png", contentId: "ea-mark", contentType: "image/png", content };
}

let logo: ReturnType<typeof loadLogo> | undefined;

export function emailLogo() {
  return logo ??= loadLogo();
}
