import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { StarRow } from "@/components/Testimonials";
import { googleRating } from "@/data/reviews";
import { getRoute } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/kontakt");

export const metadata: Metadata = buildMetadata(route);

export default function ContactPage() {
  return (
    <main className="bg-[#f7f5ef]">
      <div className="site-width grid min-h-[calc(100svh-var(--header-height))] grid-cols-1 content-center gap-4 py-5 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-x-[min(5vw,5rem)] lg:gap-y-5 lg:py-[clamp(1.5rem,calc(20vh-8rem),5rem)]">
        <ContactForm>
          <div className="lg:self-end">
            <div className="hidden sm:block"><Breadcrumbs
              items={[
                { name: "Hem", path: "/" },
                { name: "Kontakt", path: "/kontakt" },
              ]}
            /></div>
            <h1 className="sm:mt-3 font-display text-[clamp(1.875rem,9.8vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.04em] text-balance lg:mt-6 lg:text-[min(4.7vw,4.125rem)]">
              {route.h1}
            </h1>
            <p className="mt-2 max-w-lg text-base leading-normal text-pretty text-stone-700 sm:text-lg lg:mt-5">
              Berätta vad du vill göra och var. Vi svarar normalt inom ett dygn på vardagar.
            </p>
            <ContactDetails />
          </div>
          <div className="order-last mt-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
            <Link
              href="/#omdomen"
              className="mx-auto flex min-h-11 w-fit flex-wrap items-center justify-center gap-2 text-sm text-stone-700 underline-offset-4 hover:underline lg:mx-0"
            >
              <StarRow />
              {googleRating.value} på Google · {googleRating.count} omdömen
            </Link>
            <Image
              src="/images/stockholm-kontakt.webp"
              loading="lazy"
              width={2021}
              height={778}
              alt=""
              sizes="(min-width: 1440px) 570px, (min-width: 1024px) 42vw, 90vw"
              className="mt-6 h-auto w-full contrast-[1.04] mix-blend-multiply"
            />
          </div>
        </ContactForm>
      </div>
    </main>
  );
}
