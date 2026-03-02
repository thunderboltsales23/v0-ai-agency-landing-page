"use client"

import { TrendingUp, Clock, Quote } from "lucide-react"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

const logos = [
  "Solis Solar",
  "Velos SaaS",
  "NovaPay",
  "ArcTech",
  "Prism AI",
  "Helix Co",
]

export function SocialProof() {
  return (
    <section id="proof" className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            Results
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-5xl">
            Real Outcomes, Real Revenue
          </h2>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Revenue stat */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-xl p-6">
              <div>
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="size-5 text-primary" />
                </div>
                <p className="mt-4 text-4xl font-bold text-foreground">
                  +310%
                </p>
                <p className="mt-1 font-mono text-sm text-primary">
                  Revenue Surge
                </p>
              </div>
              <div className="mt-4 border-t border-border/50 pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground">Solis Solar</span> went
                  from 4-hour follow-up to 2-second AI response. Revenue
                  tripled in 90 days.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Time saved stat */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-xl p-6">
              <div>
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="size-5 text-primary" />
                </div>
                <p className="mt-4 text-4xl font-bold text-foreground">
                  15 hrs
                </p>
                <p className="mt-1 font-mono text-sm text-primary">
                  Reclaimed Weekly
                </p>
              </div>
              <div className="mt-4 border-t border-border/50 pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground">Velos SaaS</span>{" "}
                  eliminated manual lead pre-qualification. Their team now
                  focuses on closing, not chasing.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Testimonial + Marquee */}
          <ScrollReveal delay={0.3} className="md:col-span-2 lg:col-span-1">
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-xl p-6">
              <div>
                <Quote className="size-8 text-primary/30" />
                <blockquote className="mt-3 text-lg leading-relaxed text-foreground">
                  {
                    "\"Our first $12k contract was closed by the Thunderbolt agent at 3 AM.\""
                  }
                </blockquote>
                <p className="mt-3 font-mono text-sm text-muted-foreground">
                  -- CEO, NovaPay Fintech
                </p>
              </div>

              {/* Logo marquee */}
              <div className="mt-6 overflow-hidden border-t border-border/50 pt-4">
                <div className="flex animate-marquee gap-8">
                  {[...logos, ...logos].map((name, i) => (
                    <span
                      key={i}
                      className="shrink-0 font-mono text-xs text-muted-foreground/60"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
