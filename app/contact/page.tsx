"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Zap, Send, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Placeholder: would send to API
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen px-4 py-16">
      <div className="mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2">
            <Zap className="size-5 text-primary" />
            <span className="font-mono text-sm text-primary">Contact Us</span>
          </div>
          <h1 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
            {"Let's Build Something"}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            {"Ready to turn your website into a revenue machine? Reach out and we'll get back to you within 24 hours."}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="glass-card flex flex-col items-center rounded-xl p-10 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                  <Send className="size-6 text-primary" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-foreground">
                  Message Sent
                </h2>
                <p className="mt-2 text-muted-foreground">
                  {"We'll review your message and get back to you within 24 hours."}
                </p>
                <Button asChild className="mt-6 cursor-pointer">
                  <Link href="/">Return Home</Link>
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card flex flex-col gap-5 rounded-xl p-6 md:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <Input
                      id="contact-name"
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
                      htmlFor="contact-email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <Input
                      id="contact-email"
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
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-company"
                    className="text-sm font-medium text-foreground"
                  >
                    Company
                  </label>
                  <Input
                    id="contact-company"
                    placeholder="Acme Inc."
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 w-full cursor-pointer"
                >
                  <Send className="mr-2 size-4" />
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    hello@thunderbolt.systems
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Location
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    Remote-first. Worldwide.
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Response Time
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    Within 24 hours
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-6">
              <p className="text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-green-500" />
                  <span className="font-mono text-xs">
                    Build Slots: 2/5 Available
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
