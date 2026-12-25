import Image from "next/image";
import Link from "next/link";
import { PhotoCredit } from "@/components/PhotoCredit";

const steps = [
  {
    title: "Platsbesök och offert",
    body: "På plats visar du vad du vill ändra och vad du vill behålla. Vi går igenom alternativen och tar fram en kostnadsfri offert med tidsplan.",
  },
  {
    title: "Planering och avtal",
    body: "Vi skriver ner vad som ingår, vilka material vi ska använda och när arbetet ska vara klart. Du ordnar bygglov och andra godkännanden om det behövs.",
  },
  {
    title: "Byggmöten och uppföljning",
    body: "På byggmötena följer vi upp arbetet. Behöver vi ändra något går vi igenom vad det innebär för priset och tidsplanen. Vi gör ändringen först när vi är överens.",
  },
  {
    title: "Förbesiktning och slutbesiktning",
    body: "Vi gör förbesiktningar under arbetets gång. Vid slutbesiktningen går vi tillsammans igenom resultatet, stämmer av mot avtalet och lämnar över dokumentationen.",
  },
];

const photos = [
  { src: "/images/projects/lagenhetsrenovering-sickla/03.jpg", alt: "Rum i en lägenhet där tapeten är nedriven och ligger på golvet" },
  { src: "/images/projects/lagenhetsrenovering-sickla/02.jpg", alt: "Samma lägenhet med vita väggar och nytt ljust trägolv" },
];

export function ProcessStory() {
  return (
    <section id="byggprocess" aria-labelledby="process-title" className="site-width section-pad scroll-mt-[var(--header-height)] lg:grid lg:grid-cols-2 lg:gap-x-[6vw]">
      <h2 id="process-title" className="section-title">Från idé till färdigt bygge</h2>
      <div className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-9">
        <div className="grid grid-cols-2 gap-2 lg:gap-3">
          {photos.map(({ src, alt }) => (
            <div key={src} className="relative aspect-[3/4] bg-stone-200">
              <Image src={src} alt={alt} fill sizes="(min-width: 1440px) 300px, (min-width: 1024px) 21vw, 45vw" className="object-cover" />
            </div>
          ))}
        </div>
        <PhotoCredit slug="lagenhetsrenovering-sickla" />
      </div>
      <div className="mt-6 lg:col-start-2 lg:row-start-2 lg:mt-9">
        <ol className="divide-y divide-stone-300 border-t border-stone-300">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[1.75rem_1fr] items-baseline py-4 sm:grid-cols-[3rem_1fr] sm:py-5">
              <span aria-hidden className="font-display text-xl font-bold">{index + 1}</span>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight sm:text-[1.375rem]">{step.title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-pretty text-stone-600 sm:text-base">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link href="/kontakt" className="text-link mt-3">Be om ett kostnadsfritt platsbesök</Link>
      </div>
    </section>
  );
}
