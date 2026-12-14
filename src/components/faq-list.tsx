import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqItems } from "@/data/faq";

export function FaqList() {
  return (
    <Accordion.Root type="single" collapsible className="border-t border-line">
      {faqItems.map((item) => (
        <Accordion.Item key={item.id} value={item.id} className="border-b border-line">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-left">
              <span className="font-display text-lg text-fg sm:text-xl">{item.question}</span>
              <Plus
                className="size-4 shrink-0 text-gold transition-transform duration-200 group-data-[state=open]:rotate-45"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-content">
            <p className="max-w-2xl pb-5 text-muted">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
