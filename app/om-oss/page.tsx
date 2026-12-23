import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Phone, SealCheck } from "@phosphor-icons/react/ssr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FullReviews } from "@/components/HomeReviews";
import { StarRow } from "@/components/Testimonials";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { about } from "@/data/about";
import { areas } from "@/data/areas";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { googleRating, reviews } from "@/data/reviews";
import { getRoute } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";
import { CraftStories } from "./CraftStories";

const route = getRoute("/om-oss");
export const metadata: Metadata = buildMetadata(route);
const { story } = about;

const questions = [
  {
    question: "Vad behöver jag ordna innan bygget startar?",
    answer: "Du ansvarar för att söka bygglov om det behövs. Kräver renoveringen godkännande från föreningens styrelse eller fastighetsägaren ordnar du även det. Vi går igenom arbetet, materialen och tidsplanen med dig inför offerten.",
    link: "/kontakt",
    action: "Be om en offert",
  },
  {
    question: "Vad behöver vår BRF förbereda inför första mötet?",
    answer: "Berätta vilka delar av fastigheten ni vill renovera och när styrelsen behöver ett beslutsunderlag. På plats går vi igenom hur vi får tillträde, hur de boende påverkas och om vi kan dela upp arbetet i etapper.",
    link: "/kontakt?kund=brf",
    action: "Begär offert för er BRF",
  },
  {
    question: "Kan vi hålla verksamheten öppen under bygget?",
    answer: "Det beror på vad vi ska bygga om och hur ni använder lokalen. Visa oss vilka ytor ni behöver ha tillgång till och under vilka tider. Då kan vi bedöma vad vi kan göra i etapper och när ni kan behöva stänga.",
    link: "/kontakt?kund=foretag",
    action: "Prata med oss om lokalen",
  },
  {
    question: "Kan ni hålla ihop hela bygget?",
    answer: "Ja, vid en totalentreprenad har du en kontaktperson som samordnar alla yrkesgrupper. Vi håller byggmöten och gör förbesiktningar under arbetets gång. Vid slutbesiktningen går vi tillsammans igenom hela bygget och stämmer av resultatet mot avtalet.",
    link: "/tjanster/totalentreprenad",
    action: "Läs om totalentreprenad",
  },
];

function Introduction() {
  return (
    <header className="paper">
      <div className="site-width grid items-center gap-y-6 py-8 sm:py-12 md:grid-cols-[1fr_1.04fr] md:gap-x-[5vw] lg:gap-x-[6vw] lg:py-[clamp(4rem,6vw,6rem)]">
        <div>
          <Breadcrumbs items={[{ name: "Hem", path: "/" }, { name: "Om oss", path: route.path }]} />
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-widest text-[#815932] uppercase before:h-px before:w-8 before:bg-current sm:hidden">Om oss</p>
          <h1 className="font-display text-[clamp(3rem,16vw,5rem)] leading-[0.98] font-bold tracking-[-0.055em] sm:mt-5 md:text-[min(7.3vw,7.3rem)] lg:mt-8">
            Varje detalj<br /><em className="font-serif font-normal tracking-[-0.06em] text-[#815932]">räknas.</em>
          </h1>
        </div>
        <div>
          <p className="max-w-lg text-xl leading-snug font-medium tracking-tight text-pretty lg:text-2xl">{about.intro}</p>
          <p className="lead mt-4 max-w-md">{about.experience}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 max-[380px]:gap-x-3 lg:mt-9">
            <a className="action-link max-[380px]:gap-1.5 max-[380px]:px-2.5 max-[380px]:text-sm" href={company.phoneHref} aria-label={`Ring ${company.displayName} på ${company.phone}`}>
              <Phone />{company.phone}
            </a>
            <a href="#detaljer" className="text-link max-[380px]:gap-1 max-[380px]:text-sm">Se vårt hantverk <ArrowDown /></a>
          </div>
        </div>
      </div>
    </header>
  );
}

function CompanyFacts() {
  const links = [
    { value: projects.length, text: "Projekt att utforska", href: "/projekt" },
    { value: areas.length, text: "Orter i Storstockholm", href: "/omraden" },
    { value: googleRating.value, text: `På Google · ${googleRating.count} omdömen`, href: "#omdomen" },
  ];
  return (
    <nav aria-label="Fakta om företaget" className="border-y border-stone-200">
      <div className="site-width grid divide-y divide-stone-200 py-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-9">
        {links.map(({ value, text, href }) => (
          <Link key={href} href={href} className="group flex items-center gap-4 py-3 sm:flex-col sm:gap-1 sm:py-1 lg:flex-row lg:justify-center lg:gap-5">
            <span className="min-w-16 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-center lg:text-5xl">{value}</span>
            <span className="inline-flex items-center gap-2 text-sm text-stone-700 underline-offset-4 group-hover:underline">
              {text} <ArrowUpRight className="size-4 shrink-0" />
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

function CompanyVision() {
  return (
    <section className="site-width section-pad grid items-center gap-8 lg:grid-cols-2 lg:gap-[6vw]">
      <div className="lg:col-start-2">
        <p className="mb-4 text-sm font-medium text-[#805634]">Vår vision</p>
        <h2 className="section-title">{story.title}</h2>
        <div className="lead mt-6 space-y-4">
          {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <figure className="relative aspect-[3/2] overflow-hidden rounded-xl lg:col-start-1 lg:row-start-1 lg:aspect-square">
        <Image src={story.photo} sizes="(min-width:1024px) 45vw, 90vw" fill alt="Tillbyggnaden med trästomme intill det gula huset på Ingarö" className="object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-5 pt-12 pb-3 text-white sm:px-7 sm:pb-5">
          <Link href={story.href} className="text-link">Tillbyggnad på Ingarö <ArrowUpRight /></Link>
        </figcaption>
      </figure>
    </section>
  );
}

function CustomerQuestions() {
  return (
    <section className="site-width section-pad grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-[6vw]">
      <div>
        <h2 className="section-title">Innan du bestämmer dig</h2>
        <p className="lead mt-5">Vi går gärna igenom hur ett bygge skulle fungera hemma hos dig, i föreningen eller på jobbet.</p>
        <a href={company.certificationUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-5">
          <SealCheck /> Se certifiering hos Kvalitetspartner <ArrowUpRight />
        </a>
        <p className="mt-2 text-sm text-stone-600">{company.legalName} · <span className="whitespace-nowrap">Org.nr {company.orgNumber}</span></p>
      </div>
      <Accordion type="single" collapsible defaultValue="0" className="rounded-none border-x-0 border-stone-300">
        {questions.map(({ question, answer, link, action }, index) => (
          <AccordionItem key={question} value={String(index)} className="data-open:bg-transparent">
            <AccordionTrigger className="min-w-0 cursor-pointer gap-3 px-0 py-5 text-left [overflow-wrap:anywhere] text-base font-semibold sm:text-lg">{question}</AccordionTrigger>
            <AccordionContent className="h-auto text-base leading-relaxed text-stone-700">
              <p>{answer}</p>
              <Link href={link} className="text-link text-ink">{action} <ArrowUpRight /></Link>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function CustomerVoices() {
  const selected = reviews.filter(({ text }) => /köket|kontor/i.test(text));
  const featured = selected.length >= 2 ? selected.slice(0, 2) : reviews.slice(0, 2);
  if (!featured.length) return null;
  return (
    <section id="omdomen" className="paper scroll-mt-[var(--header-height)]">
      <div className="site-width section-pad">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">Med kundernas ord</h2>
          <FullReviews current={reviews.indexOf(featured[0])} />
        </div>
        <div className="mt-8 grid gap-9 border-t border-stone-300 pt-8 md:grid-cols-2 md:gap-[6vw]">
          {featured.map((review) => {
            const excerpt = review.text.split("\n\n")[0];
            return (
              <figure key={review.author}>
                <StarRow count={review.rating} />
                <blockquote className="mt-4 font-serif text-[clamp(1.5rem,2.4vw,2.3rem)] leading-[1.2] text-pretty">”{excerpt}”</blockquote>
                <figcaption className="mt-5 text-sm font-medium">{review.author} · Google</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main>
      <Introduction />
      <CompanyFacts />
      <CompanyVision />
      <CraftStories />
      <CustomerQuestions />
      <CustomerVoices />
      <section className="site-width section-pad grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="section-title">Vad vill du bygga?</h2>
          <p className="lead mt-4">{about.closing}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-end">
          <a className="action-link" href={company.phoneHref}><Phone />{company.phone}</a>
          <Link href="/kontakt" className="text-link">Skriv till oss <ArrowUpRight /></Link>
        </div>
      </section>
    </main>
  );
}
