import type { Metadata } from "next";
import { areas } from "@/data/areas";
import { company } from "@/data/company";
import type { RouteSeo } from "@/data/routes";
import { services, type Service } from "@/data/services";

const areaServed = ["Stockholms län", ...areas.map(({ name }) => name)].map((name) => ({ "@type": "Place", name }));

export function buildCanonical(path: string) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return new URL(normalizedPath, company.domain).toString();
}

/** The photo at the width link previews use. Some originals are over 10 MB, more than chat apps will load. */
function buildShareImage(path: string) {
  return new URL(`/_next/image?url=${encodeURIComponent(path)}&w=1200&q=75`, company.domain).toString();
}

export function buildMetadata(
  route: Pick<RouteSeo, "path" | "title" | "description">,
  social?: { title?: string; image?: { url: string; alt: string } },
): Metadata {
  const canonical = buildCanonical(route.path);
  const socialTitle = social?.title ?? route.title;
  const service = services.find(({ slug }) => route.path === `/tjanster/${slug}`);
  const photo = social?.image
    ?? (service && { url: service.image, alt: service.imageAlt })
    ?? { url: "/images/projects/altan-arbete/04.jpg", alt: "Trädäck i flera nivåer där brädorna följer trappans vinklar" };
  const image = { url: buildShareImage(photo.url), alt: photo.alt };

  return {
    title: route.title,
    description: route.description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description: route.description,
      url: canonical,
      siteName: company.displayName,
      locale: "sv_SE",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: route.description,
      images: [image.url],
    },
  };
}

/** Metadata for pages outside the static routeSeo table (area pages, omraden index). */
export function buildPageMetadata(args: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: { url: string; alt: string };
}): Metadata {
  const base = buildMetadata(args, args.image ? { image: args.image } : undefined);
  return args.keywords ? { ...base, keywords: args.keywords } : base;
}

export function buildRecruitmentMetadata(args: {
  path: string;
  title: string;
  description: string;
  socialTitle?: string;
  image: { url: string; alt: string };
}): Metadata {
  const metadata = buildMetadata(args, {
    title: args.socialTitle,
    image: args.image,
  });

  return {
    ...metadata,
    robots:
      process.env.VERCEL_ENV === "preview"
        ? { index: false, follow: false }
        : { index: true, follow: true },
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
    areaServed,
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
    name: company.displayName,
    alternateName: company.legalName,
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
  service: Pick<Service, "title" | "summary" | "slug" | "image">,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${company.domain}/tjanster/${service.slug}#service`,
    name: service.title,
    description: service.summary,
    url: buildCanonical(`/tjanster/${service.slug}`),
    image: new URL(service.image, company.domain).toString(),
    provider: { "@id": `${company.domain}/#business` },
    areaServed,
  };
}

export function buildArticleJsonLd(args: {
  path: string;
  title: string;
  description: string;
  image: string;
  modified: string;
}) {
  const organization = { "@id": `${company.domain}/#organization` };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: args.title,
    description: args.description,
    image: new URL(args.image, company.domain).toString(),
    mainEntityOfPage: buildCanonical(args.path),
    inLanguage: "sv-SE",
    dateModified: args.modified,
    author: organization,
    publisher: organization,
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
