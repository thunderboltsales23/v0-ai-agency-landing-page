"use client"

import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { MessageCircle } from "lucide-react"

const faqs = [
  {
    q: "Won't AI hallucinate and say something wrong to my leads?",
    a: "Our agents use RAG-sandboxed logic -- they can only reference your verified business data, pricing, and approved messaging. Zero hallucination risk on outbound communications.",
  },
  {
    q: "How secure is my data?",
    a: "SOC2 compliant infrastructure with end-to-end encryption. Your business data is siloed, never shared, and you retain full ownership. We can provide our security documentation on request.",
  },
  {
    q: "How much of my time does this require?",
    a: "About 30 minutes for initial setup. We handle the rest -- from intake to deployment. After launch, the system runs autonomously with optional weekly performance reviews.",
  },
]

interface FaqSectionProps {
  onCtaClick: () => void
}

export function FaqSection({ onCtaClick }: FaqSectionProps) {
  return (
    <section id="faq" className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-5xl">
            Common Objections, Handled
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Accordion type="single" collapsible className="mt-12">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-base text-foreground hover:no-underline hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-12 text-center">
          <p className="text-muted-foreground">
            {"Still have questions? Let's talk."}
          </p>
          <Button
            size="lg"
            onClick={onCtaClick}
            className="mt-4 cursor-pointer px-8"
          >
            <MessageCircle className="mr-2 size-4" />
            {"Let's Talk"}
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
