"use client"

import { useEffect, useRef, useState } from "react"

// A number that counts up once, when it scrolls into view, with a short
// teal bar that fills underneath it. People who turn off motion see the final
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
          const t = Math.min((now - start) / duration, 1)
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
      <span className="mt-1 h-1 w-10 overflow-hidden rounded-full bg-[#00A7B7]/15">
        <span
          className="block h-full rounded-full bg-[#00A7B7] transition-[width] ease-out"
          style={{ width: started ? "100%" : "0%", transitionDuration: `${duration}ms` }}
        />
      </span>
    </span>
  )
}
