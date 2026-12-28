"use client"

import { useEffect } from "react"
import {
  CONVERSION_BOOKING_CLICK,
  PHONE_TAP_LABEL,
  adsConversion,
  metaEvent,
  pushEvent,
} from "@/lib/tracking"

/**
 * Site-wide analytics tracker.
 *
 * One delegated click listener on the document, so every "Book My Free
 * Consultation" button (now linking to the /book page, or to Calendly
 * directly) and every phone number link is tracked wherever it sits.
 *
 * dataLayer events (wired up to conversions inside GTM container GTM-MFK3C7XM):
 *  - consultation_booking_click  (any link to /book or to Calendly)
 *  - phone_click                 (any tel: link)
 *
 * consultation_booking_complete is pushed from components/book-calendly.tsx
 * when Calendly confirms a booking. contact_form_submit is pushed from the
 * contact form handler.
 */
export function AnalyticsTracker() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest("a")
      if (!anchor) return

      const href = anchor.getAttribute("href") || ""
      let isBooking = href.includes("calendly.com")
      if (!isBooking && !href.startsWith("tel:")) {
        try {
          const url = new URL(href, window.location.href)
          isBooking = url.origin === window.location.origin && url.pathname.replace(/\/$/, "") === "/book"
        } catch {
          isBooking = false
        }
      }

      if (isBooking) {
        pushEvent({
          event: "consultation_booking_click",
          link_url: href,
          page_location: window.location.pathname,
        })
        // Google Ads conversion: "RR Booking button click"
        adsConversion(CONVERSION_BOOKING_CLICK)
      } else if (href.startsWith("tel:")) {
        pushEvent({
          event: "phone_click",
          link_url: href,
          page_location: window.location.pathname,
        })
        metaEvent("Contact")
        // Google Ads conversion: "Phone tap"
        adsConversion(PHONE_TAP_LABEL)
      }
    }

    // As soon as a booking button is touched, open the connection to Calendly,
    // so the calendar on the booking page starts loading sooner
    let warmed = false
    function warmUp(e: PointerEvent) {
      if (warmed) return
      const href = (e.target as HTMLElement | null)?.closest("a")?.getAttribute("href") || ""
      if (href.replace(/\/$/, "") !== "/book") return
      warmed = true
      for (const origin of ["https://calendly.com", "https://assets.calendly.com"]) {
        const link = document.createElement("link")
        link.rel = "preconnect"
        link.href = origin
        link.crossOrigin = "anonymous"
        document.head.appendChild(link)
      }
    }

    document.addEventListener("click", handleClick)
    document.addEventListener("pointerdown", warmUp, { passive: true })
    return () => {
      document.removeEventListener("click", handleClick)
      document.removeEventListener("pointerdown", warmUp)
    }
  }, [])

  return null
}
