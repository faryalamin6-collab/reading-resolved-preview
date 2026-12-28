// Ad and analytics tracking helpers. The Google tag, Tag Manager and Meta
// pixel only load on readingresolved.com (see app/layout.tsx), so on test
// copies every call below quietly does nothing.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export const GOOGLE_ADS_ID = "AW-442653461"

// Google Ads conversion labels. Each one is the part after the slash in
// "AW-442653461/xxxx" from Google Ads > Goals > Conversions > the action's tag setup.
export const CONVERSION_BOOKING_CLICK = "bEhLCO74pcEdEJW2idMB" // "RR Booking button click"
export const CONVERSION_CONTACT_FORM = "vjftCKHeocEdEJW2idMB" // "RR Contact form sent"
export const CONVERSION_CONTACT_FORM_OLD = "FGgKCOaXsJsYEJW2idMB" // earlier contact form action

// Not created in Google Ads yet. Paste each label in once the conversion
// action exists; until then these conversions are skipped.
export const BOOKING_COMPLETED_LABEL = "" // "Booking completed" (Calendly booking confirmed)
export const PHONE_TAP_LABEL = "" // "Phone tap"

export function adsConversion(label: string) {
  if (!label) return
  window.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` })
}

export function pushEvent(data: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(data)
}

export function metaEvent(name: string) {
  window.fbq?.("track", name)
}
