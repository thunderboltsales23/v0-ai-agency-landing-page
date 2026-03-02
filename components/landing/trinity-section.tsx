"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { MessageSquare, Zap, CalendarCheck, ArrowRight } from "lucide-react"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

const steps = [
  {
    icon: MessageSquare,
    title: "Semantic Intake",
    desc: "AI ingests your business context, ICP data, and top-performer patterns.",
  },
  {
    icon: Zap,
    title: "Value-Synth Generator",
    desc: "Dynamic assets and personalized ROI content generated for each lead.",
  },
  {
    icon: CalendarCheck,
    title: "The Automated Close",
    desc: "AI qualifies, nurtures, and books meetings 24/7 on autopilot.",
  },
]

const terminalLines = [
  "$ thunderbolt-ai --init",
  "Thunderbolt AI active...",
  "Analyzing visitor intent...",
  "High-value lead detected.",
  "Generating ROI Roadmap...",
  "Sending personalized assets...",
  "Booking meeting... Done.",
  "$ _",
]

function TerminalWindow() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayedLines, setDisplayedLines] = useState<string[]>([])

  useEffect(() => {
    if (!isInView) return
    let lineIdx = 0
    const interval = setInterval(() => {
      if (lineIdx >= terminalLines.length) {
        clearInterval(interval)
        return
      }
      const line = terminalLines[lineIdx]
      lineIdx++
      setDisplayedLines((prev) => [...prev, line])
    }, 400)
    return () => clearInterval(interval)
  }, [isInView])

  return (
    <div
      ref={ref}
      className="glass-card w-full overflow-hidden rounded-lg"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
        <div className="size-3 rounded-full bg-destructive/60" />
        <div className="size-3 rounded-full bg-yellow-500/60" />
        <div className="size-3 rounded-full bg-green-500/60" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">
          thunderbolt-agent.sh
        </span>
      </div>
      {/* Terminal body */}
      <div className="min-h-[220px] p-4">
        {displayedLines.map((line, i) => (
          <div key={i} className="font-mono text-sm leading-relaxed">
            {line.startsWith("$") ? (
              <span className="text-primary">{line}</span>
            ) : (
              <span className="text-muted-foreground">{line}</span>
            )}
          </div>
        ))}
        {displayedLines.length > 0 &&
          displayedLines.length < terminalLines.length && (
            <span className="inline-block h-4 w-2 animate-cursor-blink bg-primary" />
          )}
      </div>
    </div>
  )
}

export function TrinitySection() {
  return (
    <section id="trinity" className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-5xl">
            The Thunderbolt Trinity
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Three AI systems working in concert to turn your website into a
            revenue-generating machine.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Flowchart nodes */}
          <div className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.15}>
                <div className="glass-card glass-card-hover flex items-start gap-4 rounded-lg p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                    <step.icon className="size-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        0{i + 1}
                      </span>
                      <h3 className="font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                  {i < steps.length - 1 && (
                    <ArrowRight className="mt-2 hidden size-4 shrink-0 text-primary/40 lg:block" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Terminal */}
          <ScrollReveal delay={0.3}>
            <TerminalWindow />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
