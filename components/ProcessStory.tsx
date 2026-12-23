import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";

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

export function ProcessStory() {
  return (
    <section
      id="byggprocess"
      aria-labelledby="process-title"
      className="scroll-mt-[var(--header-height)] bg-[#f7f5ef]"
    >
      <div className="site-width grid grid-cols-[3fr_2fr] items-center gap-x-2 gap-y-5 pt-8 pb-10 sm:gap-x-6 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-8 lg:py-16 xl:gap-x-20 xl:py-20">
        <h2
          id="process-title"
          className="font-display text-[clamp(1.5rem,7.4vw,2.875rem)] leading-[1.08] font-bold tracking-tight text-balance lg:self-end lg:text-[clamp(2rem,3.4vw,3.125rem)]"
        >
          Från idé till färdigt bygge
        </h2>
        <Image
          src="/images/ritning-material.webp"
          width={1254}
          height={1254}
          alt=""
          sizes="(min-width: 1440px) 600px, (min-width: 1024px) 43vw, 36vw"
          className="h-auto w-full scale-90 contrast-[1.04] mix-blend-multiply lg:col-start-2 lg:row-span-2 lg:row-start-1"
        />
        <div className="col-span-2 lg:col-span-1 lg:self-start">
          <ol className="divide-y divide-stone-300 border-y border-stone-300">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-baseline gap-4 py-4 sm:gap-8 sm:py-5">
                <span aria-hidden className="font-mono text-sm text-[#866035]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight sm:text-[1.375rem]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-6 text-pretty text-stone-600 sm:text-base">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/kontakt"
            className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Boka ett platsbesök
            <ArrowUpRight weight="bold" className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
