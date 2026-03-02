"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

interface FooterProps {
  onCtaClick: () => void
}

export function Footer({ onCtaClick }: FooterProps) {
  return (
    <footer className="border-t border-border px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Final CTA */}
        <ScrollReveal className="text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-5xl">
            Ready to turn your website into your{" "}
            <span className="text-primary">best employee?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Stop losing leads to slow follow-up. Deploy your AI sales system in
            7 days.
          </p>
          <Button
            size="lg"
            onClick={onCtaClick}
            className="animate-pulse-glow mt-8 cursor-pointer px-8 text-base"
          >
            Start Your Thunderbolt Build
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </ScrollReveal>

        {/* Sub-links */}
        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-green-500" />
              System Status: Online
            </span>
            <span>Security: SOC2 Compliant</span>
            <span>Build Slots: 2/5 Taken</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link
              href="/contact"
              className="transition-colors hover:text-foreground"
            >
              Contact
            </Link>
            <Link
              href="#offer"
              className="transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              className="transition-colors hover:text-foreground"
            >
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="size-4 text-primary" />
            <span className="font-mono">
              Thunderbolt Sales Systems {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
