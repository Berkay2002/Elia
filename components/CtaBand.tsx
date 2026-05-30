import Link from "next/link";
import { ArrowRight, Phone } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export function CtaBand() {
  return (
    <section className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand px-6 py-14 text-brand-foreground md:px-14 md:py-20">
        <h2 className="max-w-3xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight">
          Börja med ett samtal om ditt projekt
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-brand-foreground/85">
          Ring eller skicka en förfrågan, så bokar vi ett kostnadsfritt platsbesök
          och återkommer med en tydlig offert.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="secondary" size="lg" className="h-12 rounded-xl px-7 text-base">
            <a href={company.phoneHref}>
              <Phone weight="fill" />
              Ring {company.phone}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="h-12 rounded-xl border border-brand-foreground/40 bg-transparent px-7 text-base text-brand-foreground hover:bg-brand-foreground/10"
          >
            <Link href="/kontakt">
              Begär offert
              <ArrowRight weight="bold" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
