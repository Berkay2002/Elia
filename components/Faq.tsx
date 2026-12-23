import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqJsonLd } from "@/lib/seo";

type FaqProps = {
  items: Array<{ question: string; answer: string }>;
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
      <Accordion type="single" collapsible className="w-full border-y border-stone-200">
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`}>
            <AccordionTrigger className="min-w-0 cursor-pointer gap-3 px-0 py-5 text-left [overflow-wrap:anywhere] sm:gap-6 sm:px-4 text-base font-semibold sm:text-lg">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="h-auto px-0 pb-6 text-base sm:px-4 leading-relaxed text-stone-700">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
