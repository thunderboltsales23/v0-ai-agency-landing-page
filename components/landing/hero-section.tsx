"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface HeroSectionProps {
  onCtaClick: () => void
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
}

export function HeroSection({ onCtaClick }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen items-start justify-center overflow-hidden px-4 pt-32 pb-80 lg:pb-96">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-xs text-primary">
            2 slots remaining for March
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Your Website Should Close Your Deals.{" "}
          <span className="text-primary">Not Just Look Pretty.</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          {"The '7-Day Thunderbolt' System: We deploy your AI-powered site and 3 'Closer Agents' in 7 days. If you don't qualify a lead in 14 days, you pay $0."}
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Button
            size="lg"
            onClick={onCtaClick}
            className="animate-pulse-glow cursor-pointer px-8 text-base"
          >
            Secure Your 7-Day Build
            <ArrowRight className="ml-2 size-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="cursor-pointer border-border text-foreground hover:border-primary/40 hover:text-primary"
          >
            <a href="#trinity">See How It Works</a>
          </Button>
        </motion.div>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 text-sm text-muted-foreground"
        >
          No contracts. 14-day money-back guarantee.
        </motion.p>
      </div>

      {/* Thunderbolt Agent workflow visual */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 z-10 w-full max-w-5xl -translate-x-1/2 px-4 lg:bottom-12"
      >
        <div className="glass-card glow-border overflow-hidden rounded-xl p-2">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-lg">
            <Image
              src="/images/thunderbolt-agent.jpg"
              alt="Thunderbolt Agent workflow automation dashboard showing AI-powered lead qualification pipeline"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1024px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
