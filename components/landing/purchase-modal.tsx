"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Shield, Zap, Check } from "lucide-react"

interface PurchaseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PurchaseModal({ open, onOpenChange }: PurchaseModalProps) {
  const [step, setStep] = useState<"info" | "confirm">("info")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === "info") {
      setStep("confirm")
    } else {
      // Placeholder: would integrate with payment processor
      onOpenChange(false)
      setStep("info")
      setFormData({ name: "", email: "", company: "" })
    }
  }

  const handleOpenChange = (value: boolean) => {
    if (!value) {
      setStep("info")
    }
    onOpenChange(value)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="glass-card border-border bg-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Zap className="size-5 text-primary" />
            {step === "info"
              ? "Secure Your 7-Day Build"
              : "Confirm Your Investment"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {step === "info"
              ? "Fill in your details to reserve your build slot."
              : "Review your order and confirm."}
          </DialogDescription>
        </DialogHeader>

        {step === "info" ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="purchase-name"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <Input
                id="purchase-name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="purchase-email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </label>
              <Input
                id="purchase-email"
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="purchase-company"
                className="text-sm font-medium text-foreground"
              >
                Company
              </label>
              <Input
                id="purchase-company"
                placeholder="Acme Inc."
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <Button type="submit" size="lg" className="mt-2 w-full cursor-pointer">
              Continue to Review
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="rounded-lg border border-border bg-secondary p-4">
              <h3 className="font-mono text-sm font-medium text-primary">
                The 7-Day Revenue Autopilot
              </h3>
              <p className="mt-1 text-2xl font-bold text-foreground">$4,900</p>
              <p className="text-sm text-muted-foreground">Total Investment</p>
              <ul className="mt-3 flex flex-col gap-2">
                {[
                  "Zero-Latency Lead Capture",
                  "Custom Value-Synth Assets",
                  "24/7 Persistent Closer Agent",
                  "30-Day Model Tuning",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <Check className="size-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-primary/20 bg-primary/5 p-3">
              <Shield className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-xs text-muted-foreground">
                14 days to your first qualified lead or 100% refund. We keep the
                risk, you keep the upside.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary p-3">
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground">{formData.name}</span>
                {" - "}
                {formData.email}
              </p>
              {formData.company && (
                <p className="text-sm text-muted-foreground">
                  {formData.company}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Button type="submit" size="lg" className="w-full cursor-pointer">
                Confirm Purchase - $4,900
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setStep("info")}
                className="text-muted-foreground cursor-pointer"
              >
                Back to details
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
