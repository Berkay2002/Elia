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
    <section className="mx-auto max-w-3xl px-4 py-20 md:px-6">
      <JsonLd data={buildFaqJsonLd(items)} />
      <h2 className="font-display text-[clamp(1.875rem,3.5vw,2.75rem)] font-bold tracking-tight">
        {heading}
      </h2>
      <Accordion type="single" collapsible className="mt-8 w-full">
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`}>
            <AccordionTrigger className="text-left text-base font-medium">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
