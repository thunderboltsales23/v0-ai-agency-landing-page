"use client"

import { useState } from "react"
import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { TrinitySection } from "@/components/landing/trinity-section"
import { OfferCard } from "@/components/landing/offer-card"
import { SocialProof } from "@/components/landing/social-proof"
import { StrikeTeam } from "@/components/landing/strike-team"
import { FaqSection } from "@/components/landing/faq-section"
import { Footer } from "@/components/landing/footer"
import { PurchaseModal } from "@/components/landing/purchase-modal"
import { BackToTop } from "@/components/landing/back-to-top"

export default function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false)

  const openModal = () => setModalOpen(true)

  return (
    <>
      <Navbar onCtaClick={openModal} />
      <main>
        <HeroSection onCtaClick={openModal} />
        <TrinitySection />
        <OfferCard onCtaClick={openModal} />
        <SocialProof />
        <StrikeTeam />
        <FaqSection onCtaClick={openModal} />
      </main>
      <Footer onCtaClick={openModal} />
      <PurchaseModal open={modalOpen} onOpenChange={setModalOpen} />
      <BackToTop />
    </>
  )
}
