"use client"

import { useState } from "react"
import {
  Mail,
  Phone,
  Send,
  MapPin,
  Calendar,
  CheckCircle2,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { socialProfiles } from "@/lib/social"
import { bebas, montserrat } from "@/components/home-fonts"
import { BookButton, Eyebrow, Heading } from "@/components/home-ui"
import Image from "next/image"

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to send message.")
      }

      // GTM conversion event: fires only on confirmed successful submission
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "contact_form_submit",
        page_location: "/contact",
      })

      // Google Ads conversion: fires directly via gtag on the success callback
      // (the form shows an inline confirmation instead of redirecting).
      window.gtag?.("event", "conversion", {
        send_to: "AW-442653461/FGgKCOaXsJsYEJW2idMB",
      })
      // Google Ads conversion: "RR Contact form sent"
      window.gtag?.("event", "conversion", {
        send_to: "AW-442653461/vjftCKHeocEdEJW2idMB",
      })
      // Meta pixel: contact form lead
      window.fbq?.("track", "Lead")

      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass = "h-12 rounded-2xl border-[#14262b]/15 bg-white text-base"

  return (
    <>
      <main
        className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-14 pt-10 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-6 lg:pb-20 lg:pt-14">
            {/* On phones the photo sits right under the heading */}
            <div className="text-center lg:self-end lg:text-left">
              <p className="rr-reveal mx-auto w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b] lg:mx-0">
                Contact us
              </p>
              <Heading as="h1" className="rr-reveal rr-d1 mt-6 text-[2.5rem] sm:text-6xl md:text-7xl">
                Talk to us about{" "}
                <span className="text-[#00A7B7]">your child&rsquo;s learning.</span>
              </Heading>
            </div>
            <div className="rr-reveal rr-img rr-d2 mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] shadow-xl shadow-[#14262b]/10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
              <Image
                src="/images/contact-photo.jpg"
                alt="A smiling parent on a phone call at home"
                width={1170}
                height={780}
                priority
                sizes="(min-width: 1024px) 480px, 384px"
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: "right center" }}
              />
            </div>
            <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
              <p className="rr-reveal rr-d2 mx-auto max-w-xl text-base leading-relaxed text-[#4a5a5e] sm:text-lg lg:mx-0">
                Book a free consultation, send us a message or give us a call.
                There are no wrong questions, and you don&rsquo;t need a diagnosis
                to reach out.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#00A7B7]/[0.06] py-16 lg:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.4fr_1fr]">
            {/* Form */}
            <div className="rounded-[2rem] bg-white p-7 shadow-sm sm:p-10">
              <Heading as="h2" tone="teal" className="text-4xl md:text-5xl">
                Send us a message
              </Heading>
              <p className="mt-3 text-base leading-relaxed text-[#4a5a5e]">
                Tell us a little about your child and what you&rsquo;re noticing.
                We reply within 24 hours.
              </p>

              {submitted ? (
                <div className="mt-10 animate-fade-in rounded-3xl bg-[#00A7B7]/[0.08] p-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <Heading as="h3" className="text-4xl">
                    Message sent
                  </Heading>
                  <p className="mt-3 text-base text-[#4a5a5e]">
                    {"Thank you for getting in touch. We\u2019ll reply within 24 hours."}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 flex flex-col gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="firstName" className="text-sm font-semibold">
                        First name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Your first name"
                        className={fieldClass}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="lastName" className="text-sm font-semibold">
                        Last name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Your last name"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email" className="text-sm font-semibold">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={fieldClass}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="phone" className="text-sm font-semibold">
                        Phone <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(647) 000 0000"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="subject" className="text-sm font-semibold">
                      What kind of support are you looking for?
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="For example, reading, math or academic support"
                      className={fieldClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-sm font-semibold">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="My child is in grade ___ and finds ___ hard. We have tried ___."
                      rows={5}
                      className="resize-none rounded-2xl border-[#14262b]/15 bg-white text-base"
                    />
                    <p className="text-base text-[#4a5a5e]">
                      Please keep health details out of this form. We can talk about them privately.
                    </p>
                  </div>

                  {submitError && (
                    <p className="rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="mt-2 h-14 rounded-full bg-[#00A7B7] text-base font-bold text-white shadow-lg shadow-[#00A7B7]/25 hover:bg-[#008f9d]"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {isSubmitting ? "Sending\u2026" : "Send message"}
                  </Button>
                </form>
              )}
            </div>

            {/* Other ways to reach us */}
            <aside className="flex flex-col gap-6">
              <div className="rounded-[2rem] bg-[#00A7B7] p-8 text-white">
                <Calendar className="h-7 w-7" />
                <p className="mt-4 text-2xl font-bold">Prefer to book a time?</p>
                <p className="mt-2 text-base leading-relaxed text-white/90">
                  Choose a time for your free consultation and we&rsquo;ll call you.
                </p>
                <a
                  href="/book"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-base font-bold text-[#007f8b] transition hover:bg-white/90"
                >
                  Book My Free Consultation
                </a>
              </div>

              <div className="rounded-[2rem] bg-white p-8 shadow-sm">
                <ul className="flex flex-col gap-5">
                  <li>
                    <a href="tel:+16476325801" className="flex items-start gap-4 hover:text-[#007f8b]">
                      <Phone className="mt-1 h-5 w-5 shrink-0 text-[#00A7B7]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#4a5a5e]">Call or text</span>
                        <span className="text-lg font-bold">(647) 632 5801</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/16476325801" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 hover:text-[#007f8b]">
                      <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#00A7B7]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#4a5a5e]">WhatsApp</span>
                        <span className="text-lg font-bold">Chat with us on WhatsApp</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:readingresolved@gmail.com" className="flex items-start gap-4 hover:text-[#007f8b]">
                      <Mail className="mt-1 h-5 w-5 shrink-0 text-[#00A7B7]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#4a5a5e]">Email</span>
                        <span className="text-lg font-bold">readingresolved<wbr />@gmail.com</span>
                      </span>
                    </a>
                  </li>
                  {socialProfiles.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow Reading Resolved on ${s.name} (opens in a new tab)`}
                        className="flex items-start gap-4 hover:text-[#007f8b]"
                      >
                        <s.icon className="mt-1 h-5 w-5 shrink-0 text-[#00A7B7]" aria-hidden="true" />
                        <span>
                          <span className="block text-sm font-semibold text-[#4a5a5e]">{s.name}</span>
                          <span className="text-lg font-bold">Follow Reading Resolved</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#00A7B7]" />
                    <span>
                      <span className="block text-sm font-semibold text-[#4a5a5e]">Where we work</span>
                      <span className="text-lg font-bold">Based in Mississauga &middot; In person at select locations and online worldwide.</span>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[2rem] bg-white p-8 shadow-sm">
                <Eyebrow>What happens next</Eyebrow>
                <ol className="mt-4 flex flex-col gap-3">
                  {[
                    "We reply within 24 hours.",
                    "We set up your free consultation.",
                    "You leave knowing your next step.",
                  ].map((t, i) => (
                    <li key={t} className="flex items-start gap-3 text-base leading-relaxed">
                      <span className="font-[family-name:var(--font-rr-heading)] text-2xl leading-none text-[#00A7B7]">
                        {i + 1}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </section>

        {/* Closing */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Heading tone="teal" className="text-4xl md:text-5xl">Have a quick question first?</Heading>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#4a5a5e]">
              Our answers for parents cover sessions, fees and how we track progress.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BookButton />
              <a
                href="/faq"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#00A7B7] px-7 py-[14px] text-base font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5"
              >
                Read the FAQ
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
