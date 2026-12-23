import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { HeroGallery } from "@/components/HeroGallery";
import { StarRow } from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import { googleRating } from "@/data/reviews";

export function Hero({ title }: { title: string }) {
  return (
    <section className="relative isolate -mt-[var(--header-height)] overflow-hidden bg-ink pt-[var(--header-height)] text-white">
      <HeroGallery>
        <div className="flex flex-1 flex-col items-start pt-[clamp(2rem,6svh,4rem)] pb-10 sm:justify-center sm:pt-14 sm:pb-10">
          <a
            href="#omdomen"
            className="group -my-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-[13px] font-medium max-[360px]:gap-1.5 max-[360px]:text-xs max-[360px]:[&_svg]:size-3 sm:gap-3 sm:text-sm"
          >
            <StarRow />
            <span>{googleRating.value} på Google</span>
            <span className="border-l border-white/40 pl-2 text-white/90 underline-offset-4 group-hover:underline sm:pl-3">
              {googleRating.count} omdömen
            </span>
          </a>
          <h1 className="mt-5 max-w-[11ch] font-display text-[clamp(2.5rem,13.75vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.045em] text-balance sm:mt-6 sm:text-[clamp(4.5rem,7vw,6.75rem)]">
            {title}
          </h1>
          <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-pretty text-white/90 sm:mt-6 sm:text-lg">
            Vi renoverar lägenheter och kök, anpassar kontor och bygger altaner. Vid totalentreprenad har du en kontaktperson genom hela bygget.
          </p>
          <div className="mt-6 flex w-full flex-col gap-2 sm:mt-9 sm:w-auto sm:flex-row sm:gap-3">
            <Button asChild size="lg" className="h-13 gap-4 rounded-lg bg-white px-6 text-[15px] font-semibold text-ink hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Link href="/kontakt">
                Begär kostnadsfri offert
                <ArrowRight weight="bold" className="size-5 motion-safe:transition-transform motion-safe:group-hover/button:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-lg border-white/60 bg-black/30 px-6 text-[15px] text-white backdrop-blur-sm hover:bg-black/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-13">
              <Link href="/tjanster">Se våra tjänster</Link>
            </Button>
          </div>
        </div>
      </HeroGallery>
    </section>
  );
}
