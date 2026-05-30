# EA Bygg & Detalj SEO Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js 16 multi-page marketing site for EA Bygg & Detalj with technical SEO, AI-search extractability, guarded programmatic-SEO foundations, and a non-generic premium local-business UI.

**Architecture:** Static App Router pages use centralized company, route, and service data. SEO helpers generate metadata, sitemap entries, and JSON-LD from data. UI uses Tailwind v4, `next/font`, Phosphor icons, real client imagery, and isolated GSAP client components for restrained motion.

**Tech Stack:** Next.js 16.2.6, React 19.2.6, TypeScript, Tailwind CSS v4, GSAP, `@gsap/react`, `@phosphor-icons/react`, ESLint, `tsx`, `next/image`, App Router.

---

## Design Read

Reading this as: redesign of a local construction business website for homeowners and small-business buyers, with trust-first premium craftsmanship language, leaning toward a dark architectural editorial system with restrained GSAP motion and preserved black/blue brand signals.

Dial values from `design-taste-frontend`:

- `DESIGN_VARIANCE: 5` because this is trust-first local business, not experimental agency work.
- `MOTION_INTENSITY: 4` because motion should add confidence and hierarchy, not distract from conversion.
- `VISUAL_DENSITY: 4` because pages need scan-friendly SEO content without dashboard density.

<design_plan>
Python RNG Execution:
seed = len("EA Bygg & Detalj Next.js 16 SEO rebuild") % 997 -> 39
random.choice(hero_architectures, seed=39) -> Artistic Asymmetry
random.choice(fonts, seed=39) -> Geist
random.sample(component_arsenal, 3, seed=39) -> Gapless Bento Grid, Inline Typography Images, Horizontal Accordion
random.sample(gsap_paradigms, 2, seed=39) -> Image Scale And Fade Scroll, Scroll Pinning

AIDA Check:
Navigation exists before content. Attention is asymmetric hero. Interest is service bento plus trust band. Desire is pinned process story with GSAP image scale/fade. Action is high-contrast CTA and footer contact paths.

Hero Math Verification:
Homepage H1 uses `max-w-6xl`, `text-[clamp(3rem,6vw,5.75rem)]`, and copy capped to 7 words so it fits in 2 to 3 lines. No stamp icons, no hero pill tags, no raw stats in hero.

Bento Density Verification:
Service bento uses 12 columns and 2 rows at desktop. Cell A spans 7 columns x 2 rows = 14 units. Cell B spans 5 columns x 1 row = 5 units. Cell C spans 5 columns x 1 row = 5 units. Total = 24 units, matching 12 x 2. `grid-flow-dense` is applied.

Label Sweep And Button Check:
No labels like SECTION 01, QUESTION 05, ABOUT US, or scroll cues are allowed in visible UI. Primary CTA is blue with white text. Secondary CTA is white with near-black text. Both meet WCAG AA contrast.
</design_plan>

## Required SEO Lenses

- `seo-audit`: crawlability, indexation, metadata, canonical, headings, internal links, image alt text, sitemap, robots, mobile, and Core Web Vitals.
- `ai-seo`: answer blocks, visible FAQs, structured facts in HTML, `llms.txt`, schema matching visible content, and robots policy that does not confuse Google Search with Google-Extended.
- `programmatic-seo`: no mass location pages in first release. Future location pages require unique local value and validated demand.
- `vercel-react-best-practices`: Server Components by default, client islands only for GSAP or form behavior, minimized RSC serialization, optimized icon imports, no request-time mutable module state, static data hoisted at module level, and heavy below-fold client motion lazy-loaded.

## Required UI Lenses

- `design-taste-frontend`: no AI-purple gradients, no generic three-card marketing layout, no default Inter, no hand-rolled SVG icons, no em-dashes in visible UI, one accent color, one corner-radius system, real images, explicit responsive behavior, `next/font`, dependency checks before imports.
- `gpt-taste`: AIDA page structure, wide hero typography with 2 to 3 line cap, gapless bento math, GSAP client islands, hover physics, no cheap meta labels, no invisible button text, no horizontal scroll.

## File Map

Create:

- `package.json`, `package-lock.json`
- `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- `app/tjanster/page.tsx`
- `app/tjanster/renovering-ombyggnad/page.tsx`
- `app/tjanster/totalentreprenad/page.tsx`
- `app/om-oss/page.tsx`
- `app/kontakt/page.tsx`
- `app/robots.ts`, `app/sitemap.ts`
- `components/Header.tsx`, `components/Footer.tsx`, `components/Hero.tsx`
- `components/ServiceBento.tsx`, `components/TrustBand.tsx`, `components/ProcessStory.tsx`
- `components/DeferredProcessStory.tsx`
- `components/HorizontalServices.tsx`, `components/CtaBand.tsx`, `components/ContactDetails.tsx`
- `components/ContactForm.tsx`, `components/JsonLd.tsx`
- `data/company.ts`, `data/routes.ts`, `data/services.ts`
- `lib/seo.ts`
- `public/images/*`, `public/llms.txt`
- `scripts/download-assets.ps1`
- `scripts/verify-assets.mjs`
- `scripts/verify-content.ts`
- `scripts/verify-seo-data.ts`
- `scripts/verify-design-preflight.mjs`
- `scripts/verify-rendered-seo.mjs`

Track:

- `html-via-web.txt` as source evidence, because the spec references it.

---

### Task 1: Track Source Capture And Scaffolding

**Files:**
- Track: `html-via-web.txt`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

- [x] **Step 1: Create `package.json` with verified dependencies**

```json
{
  "name": "ea-bygg-detalj-seo-site",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test:content": "tsx scripts/verify-content.ts",
    "test:seo-data": "tsx scripts/verify-seo-data.ts",
    "test:assets": "node scripts/verify-assets.mjs",
    "test:design": "node scripts/verify-design-preflight.mjs",
    "test:rendered-seo": "node scripts/verify-rendered-seo.mjs http://127.0.0.1:3000",
    "verify": "npm run lint && npm run typecheck && npm run test:content && npm run test:seo-data && npm run test:assets && npm run test:design && npm run build"
  },
  "dependencies": {
    "@gsap/react": "2.1.2",
    "@phosphor-icons/react": "2.1.10",
    "gsap": "3.15.0",
    "next": "16.2.6",
    "react": "19.2.6",
    "react-dom": "19.2.6"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "4.3.0",
    "@types/node": "^22.15.29",
    "@types/react": "^19.2.7",
    "@types/react-dom": "^19.2.3",
    "eslint": "^9.28.0",
    "eslint-config-next": "16.2.6",
    "tailwindcss": "4.3.0",
    "tsx": "^4.19.4",
    "typescript": "^5.8.3"
  }
}
```

- [x] **Step 2: Create config files**

`tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

`next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
};

export default nextConfig;
```

`postcss.config.mjs`:

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

`eslint.config.mjs`:

```js
import nextVitals from "eslint-config-next/core-web-vitals";

export default [...nextVitals];
```

- [x] **Step 3: Add minimal Tailwind global layer**

`app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #f7f8fb;
  --foreground: #101114;
  --ink: #050608;
  --steel: #2b313a;
  --muted: #68707d;
  --line: #d9dee7;
  --accent: #0867d6;
  --accent-strong: #034da3;
  --radius: 14px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
}

a {
  text-decoration: none;
}

img {
  max-width: 100%;
  height: auto;
}
```

- [x] **Step 4: Add minimal App Router shell**

`app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eabyggdetalj.se"),
  title: "EA Bygg & Detalj | Byggföretag i Vega och Haninge",
  description:
    "EA Bygg & Detalj AB hjälper privatpersoner och företag med renovering, ombyggnad och totalentreprenad i Vega, Haninge och Stockholm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

`app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <main className="w-full max-w-full overflow-x-hidden">
      <h1>EA Bygg & Detalj</h1>
      <p>Byggföretag i Vega, Haninge och Stockholm söderort.</p>
    </main>
  );
}
```

- [x] **Step 5: Install and verify**

Run:

```powershell
npm install
npm run lint
npm run typecheck
npm run build
```

Expected: all commands exit `0`.

- [x] **Step 6: Commit**

```powershell
git add html-via-web.txt package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs app
git commit -m "chore: scaffold Next SEO rebuild"
```

---

### Task 2: Data And Route SEO Matrix

**Files:**
- Create: `data/company.ts`
- Create: `data/routes.ts`
- Create: `data/services.ts`
- Create: `scripts/verify-content.ts`

- [x] **Step 1: Write failing content verification**

`scripts/verify-content.ts`:

```ts
import { company } from "../data/company";
import { routeSeo } from "../data/routes";
import { services } from "../data/services";

const expectedRoutes = ["/", "/tjanster", "/tjanster/renovering-ombyggnad", "/tjanster/totalentreprenad", "/om-oss", "/kontakt"];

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

for (const service of services) {
  if (service.faqs.length < 2) {
    throw new Error(`Missing FAQ depth for ${service.slug}`);
  }
}

console.log("Content data verified.");
```

- [x] **Step 2: Run failing check**

```powershell
npm run test:content
```

Expected: module-not-found failure.

- [x] **Step 3: Create company data**

`data/company.ts`:

```ts
export const company = {
  displayName: "EA Bygg & Detalj",
  legalName: "EA Bygg & Detalj AB",
  domain: "https://eabyggdetalj.se",
  orgNumber: "559542-1792",
  phone: "073 425 25 75",
  phoneHref: "tel:+46734252575",
  email: "info@eabyggdetalj.se",
  emailHref: "mailto:info@eabyggdetalj.se",
  address: {
    street: "Gaffelseglet 44",
    postalCode: "136 56",
    locality: "Vega",
    country: "SE",
  },
  serviceAreas: ["Vega", "Haninge", "Stockholm söderort", "södra Stockholm", "Stockholms län"],
  instagram: "https://www.instagram.com/eabyggdetalj/",
  assets: {
    logo: "/images/eabyggdetalj-loggo-transparent.png",
    smallLogo: "/images/ea-logga-transparant.png",
    certification: "/images/cert.png",
    hero: "/images/livingroom.jpg",
    renovation: "/images/bathroom.jpg",
    construction: "/images/house-construction.jpg",
    about: "/images/house.jpg",
  },
} as const;
```

- [x] **Step 4: Create route SEO data**

`data/routes.ts`:

```ts
export type RouteSeo = {
  path: string;
  primaryQuery: string;
  title: string;
  description: string;
  h1: string;
  schema: "HomeAndConstructionBusiness" | "WebPage" | "Service" | "AboutPage" | "ContactPage";
};

export const routeSeo: RouteSeo[] = [
  {
    path: "/",
    primaryQuery: "byggföretag Vega",
    title: "Byggföretag i Vega och Haninge",
    description:
      "EA Bygg & Detalj AB hjälper privatpersoner och företag med renovering, ombyggnad och totalentreprenad i Vega, Haninge och Stockholm.",
    h1: "Byggföretag i Vega, Haninge och Stockholm",
    schema: "HomeAndConstructionBusiness",
  },
  {
    path: "/tjanster",
    primaryQuery: "byggtjänster Haninge",
    title: "Tjänster inom renovering och totalentreprenad",
    description:
      "Se EA Bygg & Detaljs tjänster inom renovering, ombyggnad, snickeri och totalentreprenad i Vega, Haninge och Stockholm.",
    h1: "Tjänster inom bygg, renovering och entreprenad",
    schema: "WebPage",
  },
  {
    path: "/tjanster/renovering-ombyggnad",
    primaryQuery: "renovering Haninge",
    title: "Renovering och ombyggnad i Haninge",
    description:
      "EA Bygg & Detalj utför renovering, ombyggnad och snickeriarbeten för privatpersoner och företag i Vega, Haninge och Stockholm.",
    h1: "Renovering och ombyggnad i Haninge och Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/totalentreprenad",
    primaryQuery: "totalentreprenad Haninge",
    title: "Totalentreprenad i Haninge och Stockholm",
    description:
      "Med totalentreprenad samordnar EA Bygg & Detalj planering, yrkesgrupper, utförande och kvalitetssäkring för byggprojekt.",
    h1: "Totalentreprenad för byggprojekt i Haninge och Stockholm",
    schema: "Service",
  },
  {
    path: "/om-oss",
    primaryQuery: "EA Bygg & Detalj AB",
    title: "Om EA Bygg & Detalj AB",
    description:
      "Läs om EA Bygg & Detalj AB, ett byggföretag i Vega med fokus på kvalitet, service och trygga byggprojekt i Haninge och Stockholm.",
    h1: "Om EA Bygg & Detalj AB",
    schema: "AboutPage",
  },
  {
    path: "/kontakt",
    primaryQuery: "kontakta byggfirma Haninge",
    title: "Kontakta EA Bygg & Detalj",
    description:
      "Kontakta EA Bygg & Detalj AB för offert, rådgivning, renovering, ombyggnad eller totalentreprenad i Vega, Haninge och Stockholm.",
    h1: "Kontakta EA Bygg & Detalj",
    schema: "ContactPage",
  },
];
```

- [x] **Step 5: Create service data**

`data/services.ts`:

```ts
export type Service = {
  slug: "renovering-ombyggnad" | "totalentreprenad";
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  faqs: Array<{ question: string; answer: string }>;
};

export const services: Service[] = [
  {
    slug: "renovering-ombyggnad",
    title: "Renovering och ombyggnad",
    summary:
      "Renovering och ombyggnad förbättrar funktion, känsla och kvalitet i befintliga bostäder och lokaler. EA Bygg & Detalj planerar och utför arbetet med tydlig dialog från start till färdigt resultat.",
    image: "/images/bathroom.jpg",
    imageAlt: "Renoverat badrum med modern inredning",
    faqs: [
      {
        question: "Utför ni renoveringar i Haninge och Stockholm?",
        answer:
          "Ja, EA Bygg & Detalj utför renoveringar och ombyggnader i Vega, Haninge, Stockholm söderort och närliggande delar av Stockholms län.",
      },
      {
        question: "Kan privatpersoner begära kostnadsfri offert?",
        answer:
          "Ja, privatpersoner och företag kan kontakta EA Bygg & Detalj för offert eller rådgivning inför renovering, ombyggnad och snickeriarbeten.",
      },
    ],
  },
  {
    slug: "totalentreprenad",
    title: "Totalentreprenad",
    summary:
      "Totalentreprenad ger en tydlig ansvarspunkt för byggprojektet. EA Bygg & Detalj samordnar planering, yrkesgrupper, utförande och kvalitetssäkring.",
    image: "/images/house-construction.jpg",
    imageAlt: "Hus under byggnation med trästomme",
    faqs: [
      {
        question: "Vad ingår i en totalentreprenad?",
        answer:
          "En totalentreprenad kan omfatta planering, samordning av yrkesgrupper, utförande, uppföljning och kvalitetssäkring. Exakt omfattning bestäms efter projektets behov.",
      },
      {
        question: "Varför välja en totalentreprenör?",
        answer:
          "En totalentreprenör ger en tydligare kontaktväg, minskar risken för missförstånd och gör det enklare att samordna tidplan, hantverkare och kvalitet.",
      },
    ],
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((service) => service.slug === slug);
}
```

- [x] **Step 6: Verify and commit**

```powershell
npm run test:content
git add data scripts/verify-content.ts
git commit -m "feat: add SEO route and service data"
```

---

### Task 3: Assets

**Files:**
- Create: `scripts/download-assets.ps1`
- Create: `scripts/verify-assets.mjs`
- Create: `public/images/*`

- [x] **Step 1: Add asset verifier**

`scripts/verify-assets.mjs`:

```js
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
```

- [x] **Step 2: Add download script**

`scripts/download-assets.ps1`:

```powershell
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$imageDir = Join-Path $root "public/images"
New-Item -ItemType Directory -Force -Path $imageDir | Out-Null

$assets = @(
  "bathroom.jpg",
  "ea-logga-transparant.png",
  "eabyggdetalj.jpeg",
  "eabyggdetalj-loggo-transparent.png",
  "house.jpg",
  "house-construction.jpg",
  "livingroom.jpg",
  "cert.png"
)

foreach ($asset in $assets) {
  $url = "https://eabyggdetalj.se/images/$asset"
  $out = Join-Path $imageDir $asset
  curl.exe -L --fail --silent --show-error --output $out $url
  if ((Get-Item $out).Length -lt 1024) {
    throw "Downloaded asset is too small: $asset"
  }
}

Write-Host "Downloaded $($assets.Count) assets to $imageDir"
```

- [x] **Step 3: Download, verify, commit**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/download-assets.ps1
npm run test:assets
git add scripts/download-assets.ps1 scripts/verify-assets.mjs public/images
git commit -m "chore: add client image assets"
```

---

### Task 4: SEO Helpers, Sitemap, Robots, llms.txt

**Files:**
- Create: `lib/seo.ts`
- Create: `components/JsonLd.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Create: `public/llms.txt`
- Create: `scripts/verify-seo-data.ts`

- [x] **Step 1: Add SEO verifier**

`scripts/verify-seo-data.ts`:

```ts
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
```

- [x] **Step 2: Create SEO helpers and JSON-LD**

`lib/seo.ts`:

```ts
import type { Metadata } from "next";
import { company } from "@/data/company";
import type { RouteSeo } from "@/data/routes";

export function buildCanonical(path: string) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return new URL(normalizedPath, company.domain).toString();
}

export function buildMetadata(route: Pick<RouteSeo, "path" | "title" | "description">): Metadata {
  const canonical = buildCanonical(route.path);
  return {
    title: route.title,
    description: route.description,
    alternates: { canonical },
    openGraph: {
      title: route.title,
      description: route.description,
      url: canonical,
      siteName: company.displayName,
      locale: "sv_SE",
      type: "website",
      images: [{ url: company.assets.hero, alt: "EA Bygg & Detalj byggprojekt och inomhusmiljö" }],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${company.domain}/#business`,
    name: company.legalName,
    alternateName: company.displayName,
    url: company.domain,
    logo: new URL(company.assets.logo, company.domain).toString(),
    image: new URL(company.assets.hero, company.domain).toString(),
    email: company.email,
    telephone: company.phone,
    taxID: company.orgNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.locality,
      addressCountry: company.address.country,
    },
    areaServed: company.serviceAreas.map((name) => ({ "@type": "Place", name })),
    sameAs: [company.instagram],
  };
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
```

`components/JsonLd.tsx`:

```tsx
type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
```

- [x] **Step 3: Add sitemap and robots**

`app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
import { routeSeo } from "@/data/routes";
import { company } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return routeSeo.map((route) => ({
    url: new URL(route.path, company.domain).toString(),
    lastModified: new Date(),
    changeFrequency: route.path === "/" ? "monthly" : "yearly",
    priority: route.path === "/" ? 1 : 0.8,
  }));
}
```

`app/robots.ts`:

```ts
import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${company.domain}/sitemap.xml`,
  };
}
```

Do not add a `Google-Extended` block in first release. The default `User-agent: * Allow: /` avoids accidental blocking. Any training or grounding restriction is a separate client business decision.

- [x] **Step 4: Add minimal `llms.txt`**

`public/llms.txt`:

```txt
# EA Bygg & Detalj

EA Bygg & Detalj AB är ett byggföretag i Vega som hjälper privatpersoner och företag med renovering, ombyggnad, snickeriarbeten och totalentreprenad i Haninge, Stockholm söderort, södra Stockholm och Stockholms län.

Kontakt:
- Telefon: 073 425 25 75
- E-post: info@eabyggdetalj.se
- Adress: Gaffelseglet 44, 136 56 Vega
- Webbplats: https://eabyggdetalj.se

Viktiga sidor:
- Startsida: https://eabyggdetalj.se/
- Tjänster: https://eabyggdetalj.se/tjanster
- Renovering och ombyggnad: https://eabyggdetalj.se/tjanster/renovering-ombyggnad
- Totalentreprenad: https://eabyggdetalj.se/tjanster/totalentreprenad
- Om oss: https://eabyggdetalj.se/om-oss
- Kontakt: https://eabyggdetalj.se/kontakt

Social profil:
- Instagram: https://www.instagram.com/eabyggdetalj/
```

- [x] **Step 5: Verify and commit**

```powershell
npm run test:seo-data
npm run typecheck
git add lib components/JsonLd.tsx app/sitemap.ts app/robots.ts public/llms.txt scripts/verify-seo-data.ts
git commit -m "feat: add SEO metadata and crawler files"
```

---

### Task 5: Design System Components

**Files:**
- Modify: `app/layout.tsx`
- Create: `components/Header.tsx`
- Create: `components/Footer.tsx`
- Create: `components/Hero.tsx`
- Create: `components/ServiceBento.tsx`
- Create: `components/TrustBand.tsx`
- Create: `components/CtaBand.tsx`
- Create: `components/ContactDetails.tsx`
- Create: `components/ContactForm.tsx`

- [x] **Step 1: Wire layout with business JSON-LD**

Update `app/layout.tsx` to import `Header`, `Footer`, `JsonLd`, and `buildLocalBusinessJsonLd`. Body must render:

```tsx
<JsonLd data={buildLocalBusinessJsonLd()} />
<Header />
{children}
<Footer />
```

- [x] **Step 2: Build header**

Header requirements:

- Server component.
- Uses `next/image` for logo.
- Uses crawlable `Link` elements.
- Height at desktop at or below 80px.
- One-line desktop nav.
- Primary CTA text: `Begär offert`.
- No mobile horizontal scroll.

- [x] **Step 3: Build hero**

Hero requirements:

- Server component.
- Artistic asymmetry layout.
- Uses `next/image` for foreground logo or certification and CSS background image only for non-LCP decorative treatment.
- H1 class includes `max-w-6xl` and `text-[clamp(3rem,6vw,5.75rem)]`.
- CTA row has exactly two CTAs.
- No pill tags, stamp icons, scroll cues, or hero stats.

- [x] **Step 4: Build gapless service bento**

`ServiceBento` requirements:

- Desktop grid: `grid-cols-12 grid-rows-2 grid-flow-dense`.
- First service card: `lg:col-span-7 lg:row-span-2`.
- Second card: `lg:col-span-5`.
- Trust/certification card: `lg:col-span-5`.
- Cards use `rounded-[var(--radius)]`, one radius system.
- Clickable cards use hover physics: image wrapper `overflow-hidden`, image `transition-transform duration-700 ease-out group-hover:scale-105`.

- [x] **Step 5: Build contact components**

Contact requirements:

- `ContactDetails` uses Phosphor icons from `@phosphor-icons/react`, one icon family only.
- `ContactForm` is a client or server component without fake success state.
- Submit button uses `type="button"` until real provider exists.
- Visible note says phone or email is fastest.
- Labels and inputs have AA contrast and focus ring.

- [x] **Step 6: Verify and commit**

```powershell
npm run lint
npm run typecheck
git add app/layout.tsx components
git commit -m "feat: add premium marketing components"
```

---

### Task 6: GSAP Motion Client Islands

**Files:**
- Create: `components/ProcessStory.tsx`
- Create: `components/DeferredProcessStory.tsx`
- Create: `components/HorizontalServices.tsx`

- [x] **Step 1: Create pinned process story**

`ProcessStory.tsx` requirements:

- Starts with `"use client"`.
- Imports `gsap`, `ScrollTrigger`, and `useGSAP`.
- Registers `ScrollTrigger`.
- Uses `useRef`.
- Uses `gsap.context` or `useGSAP` cleanup.
- Uses `pin: true`, `scrub: true`, and `start: "top top"` for desktop.
- Respects `prefers-reduced-motion` by skipping scroll animation.
- Visible content explains process: planering, samordning, utförande, kvalitetssäkring.
- Receives only compact primitive props if props are needed. Do not pass full company or service objects through the Server Component to Client Component boundary.
- Does not add raw `window.addEventListener("scroll")`. Let GSAP ScrollTrigger manage scroll observers and cleanup.

- [x] **Step 2: Create lazy client wrapper for below-fold motion**

`components/DeferredProcessStory.tsx`:

```tsx
"use client";

import dynamic from "next/dynamic";

export const DeferredProcessStory = dynamic(
  () => import("./ProcessStory").then((module) => module.ProcessStory),
  {
    ssr: false,
    loading: () => <section className="min-h-[60dvh]" aria-label="Byggprocess laddas" />,
  },
);
```

- [x] **Step 3: Create horizontal service accordion**

`HorizontalServices.tsx` requirements:

- Client component only if hover state needs JS. Prefer CSS hover with Tailwind group classes.
- No cheap meta labels.
- Uses service images.
- Expands slices on hover at desktop.
- Falls back to stacked cards below `md`.
- If implemented as a Client Component, pass only `slug`, `title`, `summary`, `image`, and `imageAlt` fields.

- [x] **Step 4: Verify and commit**

```powershell
npm run lint
npm run typecheck
git add components/ProcessStory.tsx components/DeferredProcessStory.tsx components/HorizontalServices.tsx
git commit -m "feat: add restrained GSAP story sections"
```

---

### Task 7: Public Pages

**Files:**
- Modify: `app/page.tsx`
- Create: `app/tjanster/page.tsx`
- Create: `app/tjanster/renovering-ombyggnad/page.tsx`
- Create: `app/tjanster/totalentreprenad/page.tsx`
- Create: `app/om-oss/page.tsx`
- Create: `app/kontakt/page.tsx`

- [x] **Step 1: Homepage**

Homepage must render:

- `main` with `overflow-x-hidden w-full max-w-full`.
- `Hero` for Attention.
- `ServiceBento` for Interest.
- `DeferredProcessStory` for Desire, so GSAP is not in the initial server-rendered payload.
- `CtaBand` for Action.
- Route metadata from `routeSeo`.
- One `h1`.
- Internal links to both service pages, about, and contact.

- [x] **Step 2: Service hub**

Service hub must render:

- Unique metadata from `/tjanster` route data.
- `Hero` with `h1` from route data.
- `HorizontalServices`.
- Short answer block explaining which service fits which project.
- Internal links to service pages and contact.

- [x] **Step 3: Service pages**

Each service page must render:

- Unique metadata from matching route data.
- One `h1`.
- Visible FAQ answers.
- FAQ JSON-LD only for the visible FAQ list.
- Cross-link to the other service page and contact page.
- No claim that FAQ rich results are expected.

- [x] **Step 4: About page**

About page must render:

- Unique metadata.
- Company story based on current source facts.
- Certification image if asset exists.
- Public listing facts framed as “verify before launch” in content only if client has not confirmed them.
- Link to contact page.

- [x] **Step 5: Contact page**

Contact page must render:

- Unique metadata.
- `ContactDetails`.
- `ContactForm`.
- NAP details visible in HTML.
- `tel:` and `mailto:` links.
- No fake form success state.

- [x] **Step 6: Verify and commit**

```powershell
npm run lint
npm run typecheck
npm run build
git add app components
git commit -m "feat: add SEO optimized public pages"
```

---

### Task 8: Verification Scripts

**Files:**
- Create: `scripts/verify-design-preflight.mjs`
- Create: `scripts/verify-rendered-seo.mjs`

- [x] **Step 1: Add design preflight script**

`scripts/verify-design-preflight.mjs`:

```js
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
```

- [x] **Step 2: Add rendered SEO verifier**

`scripts/verify-rendered-seo.mjs`:

```js
const baseUrl = process.argv[2] ?? "http://127.0.0.1:3000";
const routes = ["/", "/tjanster", "/tjanster/renovering-ombyggnad", "/tjanster/totalentreprenad", "/om-oss", "/kontakt"];

async function fetchText(path) {
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  return response.text();
}

for (const route of routes) {
  const html = await fetchText(route);
  const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1Count !== 1) {
    throw new Error(`${route} expected one h1, found ${h1Count}`);
  }
  for (const required of ['<meta name="description"', 'rel="canonical"', "EA Bygg"]) {
    if (!html.includes(required)) {
      throw new Error(`${route} missing ${required}`);
    }
  }
}

const robots = await fetchText("/robots.txt");
if (!robots.includes("Sitemap: https://eabyggdetalj.se/sitemap.xml")) {
  throw new Error("robots.txt missing sitemap");
}

const sitemap = await fetchText("/sitemap.xml");
for (const route of routes) {
  const url = route === "/" ? "https://eabyggdetalj.se/" : `https://eabyggdetalj.se${route}`;
  if (!sitemap.includes(url)) {
    throw new Error(`sitemap.xml missing ${url}`);
  }
}

const llms = await fetchText("/llms.txt");
if (!llms.includes("EA Bygg & Detalj AB")) {
  throw new Error("llms.txt missing company name");
}

console.log("Rendered SEO verified.");
```

- [x] **Step 3: Verify and commit**

```powershell
npm run test:design
git add scripts/verify-design-preflight.mjs scripts/verify-rendered-seo.mjs
git commit -m "test: add SEO and design verification"
```

---

### Task 9: Final Verification And Code Review

**Files:**
- Modify: `docs/superpowers/plans/2026-05-30-ea-bygg-seo-rebuild-implementation.md`

- [x] **Step 1: Run local verification**

```powershell
npm run verify
```

Expected: exits `0`.

- [x] **Step 2: Run rendered verification**

Terminal A:

```powershell
npm run dev -- --hostname 127.0.0.1
```

Terminal B:

```powershell
npm run test:rendered-seo
```

Expected: exits `0`.

- [x] **Step 3: Browser smoke check**

Use the in-app Browser at `http://127.0.0.1:3000`.

Check:

- Homepage hero has headline, two CTAs, no text overlap.
- Navigation opens all six routes.
- Service bento has no desktop grid holes.
- GSAP process section works and respects reduced motion when emulated.
- Contact page has visible phone, email, address, and non-fake form note.
- Mobile viewport has no horizontal scroll.
- No visible cheap meta labels, hero badges, scroll cues, or em-dashes.

- [x] **Step 4: Request code review**

Use `superpowers:requesting-code-review` over the implementation range. Reviewer must check:

- Spec compliance.
- `seo-audit`, `ai-seo`, and `programmatic-seo` compliance.
- `design-taste-frontend` and `gpt-taste` compliance.
- `vercel-react-best-practices` compliance, including package import optimization, server/client boundaries, lazy GSAP loading, and no unnecessary serialization.
- No thin location pages.
- Google-Extended not misrepresented as Search ranking control.
- `robots.txt`, `sitemap.xml`, `llms.txt`, and JSON-LD visible in rendered output.

- [x] **Step 5: Commit plan progress if updated**

```powershell
git add docs/superpowers/plans/2026-05-30-ea-bygg-seo-rebuild-implementation.md
git commit -m "docs: track SEO rebuild plan progress"
```

## Completion Criteria

- Source capture is tracked.
- `npm run verify` exits `0`.
- Rendered SEO verifier exits `0`.
- Browser smoke check passes desktop and mobile.
- Six public pages exist and are linked.
- `robots.txt`, `sitemap.xml`, and `llms.txt` are accessible.
- JSON-LD appears in rendered HTML.
- FAQ schema appears only where matching visible FAQ content exists.
- No programmatic location pages are launched.
- Design preflight passes.
- GSAP motion is isolated to client components with cleanup and reduced-motion handling.
- Code review has no Critical or Important unresolved findings.
