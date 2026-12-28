"use client"

import { useEffect, useRef, useState } from "react"

// A number that counts up once, when it scrolls into view. People who turn off motion see the final
// number straight away.
export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  duration = 1600,
}: {
  to: number
  decimals?: number
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to)
      setStarted(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        observer.disconnect()
        setStarted(true)
        const start = performance.now()
        const tick = (now: number) => {
          // The first frame's time can be a little earlier than start, so
          // keep t between 0 and 1 and the number never goes below zero
          const t = Math.min(Math.max((now - start) / duration, 0), 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(to * eased)
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  return (
    <span ref={ref} className="flex flex-col items-center">
      <span aria-hidden="true">
        {value.toFixed(decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {to.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  )
}
