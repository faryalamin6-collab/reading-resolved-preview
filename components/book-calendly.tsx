"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"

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
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void
    }
  }
}

export function BookCalendly() {
  const box = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)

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
    window.Calendly.initInlineWidget({ url: url.toString(), parentElement: el })
  }

  // Calendly reports how tall its content is, so the box grows to fit and
  // parents never scroll inside a small window
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: string; payload?: { height?: string } }
      if (data?.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h >= 500) setHeight(h)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <>
      <div
        ref={box}
        className="h-[1150px] w-full min-w-[320px] sm:h-[1050px] lg:h-[760px]"
        style={height ? { height } : undefined}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onReady={start}
      />
    </>
  )
}
