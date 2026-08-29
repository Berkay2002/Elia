import type { Metadata } from "next";
import { company } from "@/data/company";
import type { RouteSeo } from "@/data/routes";
import type { Service } from "@/data/services";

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
    twitter: {
      card: "summary_large_image",
      title: route.title,
      description: route.description,
      images: [company.assets.hero],
    },
  };
}

/** Metadata for pages outside the static routeSeo table (area pages, omraden index). */
export function buildPageMetadata(args: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const base = buildMetadata(args);
  return args.keywords ? { ...base, keywords: args.keywords } : base;
}

export function buildRecruitmentMetadata(args: {
  path: string;
  title: string;
  description: string;
  socialTitle?: string;
  image: string;
  imageAlt: string;
}): Metadata {
  const canonical = buildCanonical(args.path);
  const socialTitle = args.socialTitle ?? args.title;

  return {
    title: args.title,
    description: args.description,
    alternates: { canonical },
    robots:
      process.env.VERCEL_ENV === "preview"
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      title: socialTitle,
      description: args.description,
      url: canonical,
      siteName: company.displayName,
      locale: "sv_SE",
      type: "website",
      images: [{ url: args.image, alt: args.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: args.description,
      images: [args.image],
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
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.locality,
      addressCountry: company.address.country,
    },
    areaServed: company.serviceAreas.map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "16:00",
    },
    sameAs: [company.instagram],
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${company.domain}/#organization`,
    name: company.legalName,
    alternateName: company.displayName,
    url: company.domain,
    logo: new URL(company.assets.logo, company.domain).toString(),
    email: company.email,
    telephone: company.phone,
    sameAs: [company.instagram],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${company.domain}/#website`,
    url: company.domain,
    name: company.legalName,
    inLanguage: "sv-SE",
    publisher: { "@id": `${company.domain}/#organization` },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonical(item.path),
    })),
  };
}

export function buildServiceJsonLd(
  service: Pick<Service, "title" | "summary" | "slug">,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${company.domain}/tjanster/${service.slug}#service`,
    name: service.title,
    description: service.summary,
    provider: { "@id": `${company.domain}/#business` },
    areaServed: company.serviceAreas.map((name) => ({ "@type": "Place", name })),
  };
}

/** Service schema for a programmatic area page. */
export function buildAreaServiceJsonLd(args: {
  name: string;
  description: string;
  path: string;
  areaName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${buildCanonical(args.path)}#service`,
    name: args.name,
    description: args.description,
    url: buildCanonical(args.path),
    provider: { "@id": `${company.domain}/#business` },
    areaServed: { "@type": "Place", name: args.areaName },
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
