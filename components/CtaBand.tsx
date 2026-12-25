import { QuoteLink } from "@/components/QuoteLink";
import { Phone } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

export function CtaBand({ title = "Ska vi prata om ditt projekt?", service }: { title?: string; service?: string }) {
  return (
    <section className="border-t border-stone-200">
      <div className="site-width flex flex-col gap-7 py-12 md:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-pretty text-stone-700">
            Några rader om arbetet och var det ska göras räcker för att börja. Ring oss gärna om du hellre vill prata igenom din idé.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row sm:gap-7">
          <QuoteLink service={service} className="action-link w-full sm:w-auto">Begär offert</QuoteLink>
          <a className="text-link" href={company.phoneHref}><Phone />{company.phone}</a>
        </div>
      </div>
    </section>
  );
}
