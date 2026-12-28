"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { BOOKING_COMPLETED_LABEL, adsConversion, metaEvent, pushEvent } from "@/lib/tracking"

const CALENDLY_URL =
  "https://calendly.com/readingresolved/free-consultation-understanding-your-child-s-needs"

// Ad tracking values that are passed from this page's address into the calendar
const PASS_THROUGH = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
]

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement; resize?: boolean }) => void
    }
  }
}

export function BookCalendly() {
  const box = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const booked = useRef(false)

  const start = () => {
    const el = box.current
    if (!el || !window.Calendly) return
    el.innerHTML = ""
    const url = new URL(CALENDLY_URL)
    const params = new URLSearchParams(window.location.search)
    for (const key of PASS_THROUGH) {
      const value = params.get(key)
      if (value) url.searchParams.set(key, value)
    }
    url.searchParams.set("hide_gdpr_banner", "1")
    window.Calendly.initInlineWidget({ url: url.toString(), parentElement: el, resize: true })
  }

  // Calendly reports how tall its content is, so the box grows to fit and
  // parents never scroll inside a small window
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: string; payload?: { height?: string } }
      // A booking was confirmed inside the calendar: count it once per visit
      if (data?.event === "calendly.event_scheduled" && !booked.current) {
        booked.current = true
        metaEvent("Schedule")
        pushEvent({ event: "consultation_booking_complete", page_location: window.location.pathname })
        // Google Ads conversion: "Booking completed" (skipped until its label is filled in)
        adsConversion(BOOKING_COMPLETED_LABEL)
      }
      if (data?.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h >= 400) setHeight(h)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <>
      <div data-rr-calendar="" className="relative">
        <p className="absolute inset-x-0 top-16 text-center text-base font-medium text-[#4a5a5e]">
          Loading the booking calendar
        </p>
        <div
          ref={box}
          className="relative h-[720px] w-full min-w-[320px]"
          style={height ? { height } : undefined}
        />
      </div>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onReady={start}
      />
    </>
  )
}
