"use client"

import { Check, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

const features = [
  "Zero-Latency Lead Capture",
  "Custom 'Value-Synth' Dynamic Assets",
  "24/7 Persistent Closer Agent",
  "30-Day Model Tuning",
]

interface OfferCardProps {
  onCtaClick: () => void
}

export function OfferCard({ onCtaClick }: OfferCardProps) {
  return (
    <section id="offer" className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-mono text-sm uppercase tracking-widest text-primary">
              The Offer
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-5xl">
              The 7-Day Revenue Autopilot
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="glow-border-strong mt-12 rounded-xl bg-card p-8 md:p-10">
            {/* Price */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total Investment</p>
              <p className="mt-1 text-5xl font-bold text-foreground md:text-6xl">
                $4,900
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                One-time payment. No hidden fees.
              </p>
            </div>

            {/* Feature list */}
            <div className="mt-8 flex flex-col gap-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/50 px-4 py-3"
                >
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="size-3.5 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Guarantee */}
            <div className="mt-8 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <Shield className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground">
                  The Thunderbolt Guarantee
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  14 Days to your first qualified lead or 100% refund. We keep
                  the risk, you keep the upside.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <Button
                size="lg"
                onClick={onCtaClick}
                className="animate-pulse-glow cursor-pointer px-8 text-base"
              >
                Claim Your Build Slot
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Only 2 of 5 build slots remaining this month.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
