"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollReveal } from "@/components/animations"
import { cijFaq } from "@/lib/faq"

export function CijFaq() {
  return (
    <section
      id="cij-faq"
      aria-labelledby="cij-faq-heading"
      className="relative border-y border-border bg-muted/40 py-20 md:py-24"
    >
      <div className="container mx-auto px-6">
        <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              CIJ FAQs
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2
            id="cij-faq-heading"
            className="mb-4 text-3xl font-bold text-balance md:text-4xl"
          >
            Your Questions, Our CIJ Answers
          </h2>
          <p className="text-muted-foreground text-pretty">
            Answers for the alphaJET continuous inkjet range, taken from the
            Koenig &amp; Bauer data sheets.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mx-auto max-w-3xl">
          <Accordion
            type="single"
            collapsible
            className="bg-card/60 rounded-2xl border border-border px-5 md:px-8"
          >
            {cijFaq.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`cij-faq-${index}`}
                className="border-border"
              >
                <AccordionTrigger className="focus-visible:ring-primary/40 py-5 text-base font-medium hover:no-underline focus-visible:ring-[3px] data-[state=open]:text-primary [&>svg]:text-primary [&>svg]:size-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pr-8 pb-5 text-sm leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  )
}
