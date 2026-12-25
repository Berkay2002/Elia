import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react/ssr";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqJsonLd } from "@/lib/seo";

type FaqItem = { question: string; answer: string; link?: { href: string; label: string } };

type FaqProps = {
  items: FaqItem[];
  heading?: string;
};

export function Faq({ items, heading = "Vanliga frågor" }: FaqProps) {
  if (items.length === 0) return null;
  return (
    <section className="site-width section-pad grid gap-6 border-t border-stone-200 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <JsonLd data={buildFaqJsonLd(items)} />
      <h2 className="section-title">
        {heading}
      </h2>
      <FaqList items={items} />
    </section>
  );
}

/** <details> keeps the answers in the HTML, for search engines and for visitors without JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-stone-300 self-start border-y border-stone-300">
      {items.map((item) => (
        <details
          key={item.question}
          name="faq"
          className="group details-content:grid details-content:grid-rows-[0fr] details-content:transition-[grid-template-rows,content-visibility] details-content:transition-discrete details-content:duration-200 details-content:ease-out motion-reduce:details-content:transition-none open:details-content:grid-rows-[1fr]"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-base font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:gap-6 sm:text-lg [&::-webkit-details-marker]:hidden">
            <h3 className="min-w-0 [overflow-wrap:anywhere]">{item.question}</h3>
            <CaretDown className="mt-1 size-4 shrink-0 sm:mt-1.5 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <div className="min-h-0 overflow-hidden">
            <div className="max-w-2xl pb-6 leading-relaxed text-stone-700">
              <p>{item.answer}</p>
              {item.link && <Link href={item.link.href} className="text-link mt-1 text-ink">{item.link.label}</Link>}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
