"use client"

import { useEffect, useRef, useState } from "react"
import { preconnect } from "react-dom"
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

export function BookCalendly() {
  // Open the connections to Calendly as early as possible
  preconnect("https://calendly.com")
  preconnect("https://assets.calendly.com", { crossOrigin: "anonymous" })
  const box = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [slow, setSlow] = useState(false)
  const [link, setLink] = useState(CALENDLY_URL)
  const booked = useRef(false)

  // The calendar is placed straight away as Calendly's own inline frame, so the
  // page no longer waits for Calendly's helper script to download first
  const start = () => {
    const el = box.current
    if (!el) return
    el.innerHTML = ""
    const url = new URL(CALENDLY_URL)
    const params = new URLSearchParams(window.location.search)
    for (const key of PASS_THROUGH) {
      const value = params.get(key)
      if (value) url.searchParams.set(key, value)
    }
    setLink(url.toString())
    url.searchParams.set("hide_gdpr_banner", "1")
    url.searchParams.set("embed_domain", window.location.host)
    url.searchParams.set("embed_type", "Inline")
    const frame = document.createElement("iframe")
    frame.src = url.toString()
    frame.title = "Select a date and time for your free consultation"
    frame.width = "100%"
    frame.height = "100%"
    frame.style.border = "0"
    frame.style.display = "block"
    // Once the calendar's own page has loaded, take the loading card away
    // even if Calendly's size message is late
    frame.addEventListener("load", () => window.setTimeout(() => setLoaded(true), 800), { once: true })
    el.appendChild(frame)
  }

  useEffect(() => {
    start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // If the calendar has not drawn after about 10 seconds, offer a plain link
  // to the same booking page as well
  useEffect(() => {
    const t = window.setTimeout(() => setSlow(true), 10000)
    return () => window.clearTimeout(t)
  }, [])

  // Calendly reports how tall its content is, so the box grows to fit and
  // parents never scroll inside a small window
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: string; payload?: { height?: string } }
      // The calendar has drawn once Calendly says a booking page is showing
      if (data?.event === "calendly.event_type_viewed" || data?.event === "calendly.profile_page_viewed") setLoaded(true)
      // A booking was confirmed inside the calendar: count it once per visit
      if (data?.event === "calendly.event_scheduled" && !booked.current) {
        booked.current = true
        metaEvent("Schedule")
        pushEvent({ event: "consultation_booking_complete", page_location: window.location.pathname })
        // Google Ads conversion: "Booking completed"
        adsConversion(BOOKING_COMPLETED_LABEL)
      }
      if (data?.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h >= 400) {
          setHeight(h)
          setLoaded(true)
        }
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <>
      <div data-rr-calendar="" className="relative min-h-[720px]">
        {/* The calendar draws inside this box; it never shrinks below 720px */}
        <div
          ref={box}
          className="relative min-h-[720px] w-full min-w-[320px]"
          style={height ? { height } : { height: 720 }}
        />
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-start gap-4 rounded-[2rem] bg-white px-6 pt-24 text-center ring-1 ring-[#14262b]/[0.06]">
            <span
              className="h-10 w-10 animate-spin rounded-full border-4 border-[#00A7B7]/20 border-t-[#00A7B7] motion-reduce:animate-none"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-[#14262b]">Loading the booking calendar</p>
            {slow && (
              <p className="max-w-sm text-base leading-relaxed text-[#4a5a5e]">
                Taking a while?{" "}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#007f8b] underline underline-offset-4"
                >
                  Open the booking calendar in a new tab
                </a>
                .
              </p>
            )}
          </div>
        )}
      </div>
    </>
  )
}
