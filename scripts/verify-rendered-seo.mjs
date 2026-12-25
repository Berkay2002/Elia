const baseUrl = process.argv[2] ?? "http://127.0.0.1:3000";
const routes = [
  "/",
  "/tjanster",
  "/tjanster/renovering-ombyggnad",
  "/tjanster/totalentreprenad",
  "/tjanster/badrumsrenovering",
  "/tjanster/koksrenovering",
  "/tjanster/golvlaggning",
  "/tjanster/altan-staket-uteplats",
  "/tjanster/tillbyggnad",
  "/tjanster/takrenovering",
  "/projekt",
  "/projekt/lagenhetsrenovering-sickla",
  "/projekt/takrenovering-lidingo",
  "/projekt/tillbyggnad-ingaro",
  "/omraden",
  "/jobb",
  "/jobb/snickare-stockholm",
  "/om-oss",
  "/kontakt",
];

async function fetchText(path) {
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  return response.text();
}

const sitemap = await fetchText("/sitemap.xml");
const pages = new Set(routes);
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  pages.add(new URL(url).pathname);
}
const titles = new Map();
const shareImages = new Set();
for (const route of pages) {
  const html = await fetchText(route);
  if (!html.includes("Cookieinställningar") || /<script\b[^>]*src="https:\/\/www\.googletagmanager\.com\//.test(html)) {
    throw new Error(`${route} expected cookie settings and no Google tag before consent`);
  }
  const title = html.match(/<title>([^<]*)/)?.[1].replaceAll("&amp;", "&") ?? "";
  if (!title || title.length > 62 || titles.has(title)) {
    throw new Error(`${route} needs a unique title of at most 62 characters: "${title}" ${titles.get(title) ?? ""}`);
  }
  titles.set(title, route);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1].replaceAll("&amp;", "&") ?? "";
  if (description.length < 70 || description.length > 158) {
    throw new Error(`${route} needs a description of 70 to 158 characters, has ${description.length}`);
  }
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  for (const [, answer] of html.matchAll(/"acceptedAnswer":\{"@type":"Answer","text":"([^"]+)"/g)) {
    if (!visible.includes(answer)) {
      throw new Error(`${route} has an FAQ answer that is missing from the page: "${answer}"`);
    }
  }
  const shareImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1].replaceAll("&amp;", "&");
  if (!shareImage) {
    throw new Error(`${route} missing og:image`);
  }
  shareImages.add(shareImage);
  const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1Count !== 1) {
    throw new Error(`${route} expected one h1, found ${h1Count}`);
  }
  for (const required of ['rel="canonical"', "EA Bygg"]) {
    if (!html.includes(required)) {
      throw new Error(`${route} missing ${required}`);
    }
  }
}

for (const image of shareImages) {
  const { pathname, search } = new URL(image);
  const response = await fetch(`${baseUrl}${pathname}${search}`);
  const bytes = (await response.arrayBuffer()).byteLength;
  if (!response.ok || bytes > 600_000) {
    throw new Error(`Share image ${image} returned ${response.status} and ${bytes} bytes, expected at most 600000`);
  }
}

const robots = await fetchText("/robots.txt");
if (!robots.includes("Sitemap: https://www.eabyggdetalj.se/sitemap.xml")) {
  throw new Error("robots.txt missing sitemap");
}

for (const route of routes) {
  const url = route === "/" ? "https://www.eabyggdetalj.se/" : `https://www.eabyggdetalj.se${route}`;
  if (!sitemap.includes(url)) {
    throw new Error(`sitemap.xml missing ${url}`);
  }
}

const llms = await fetchText("/llms.txt");
if (!llms.includes("EA Bygg & Detalj AB")) {
  throw new Error("llms.txt missing company name");
}

console.log(`Rendered SEO verified on ${pages.size} pages.`);
