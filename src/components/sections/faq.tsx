import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/site";

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <Section className="border-y bg-card">
      <SectionHeading eyebrow="FAQ" title="Common" accent="questions" />
      <Reveal className="max-w-3xl">
        <Accordion type="single" collapsible>
          {items.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-base font-semibold">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
