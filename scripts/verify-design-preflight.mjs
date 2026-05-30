import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "data"];
const bannedVisiblePatterns = [
  /SECTION\s+\d/i,
  /QUESTION\s+\d/i,
  /ABOUT US/i,
  /Scroll to explore/i,
  /h-screen/,
  /lucide-react/,
];

function files(root) {
  return readdirSync(root).flatMap((entry) => {
    const path = join(root, entry);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const sourceFiles = roots.flatMap((root) => files(root)).filter((file) => /\.(tsx|ts|css)$/.test(file));

for (const file of sourceFiles) {
  const text = readFileSync(file, "utf8");
  for (const pattern of bannedVisiblePatterns) {
    if (pattern.test(text)) {
      throw new Error(`Design preflight failed in ${file}: ${pattern}`);
    }
  }
  if (text.includes("—")) {
    throw new Error(`Em dash found in ${file}`);
  }
}

console.log("Design preflight verified.");
