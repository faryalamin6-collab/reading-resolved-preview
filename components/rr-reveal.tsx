"use client"

import { useEffect } from "react"

// Plays the slide and pop in motion on elements marked rr-reveal once they
// scroll into view. Without this script everything simply shows as normal.
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add("rr-js")
    const items = Array.from(document.querySelectorAll<HTMLElement>(".rr-reveal"))
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("rr-in"))
      return
    }
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("rr-in")
            watcher.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    )
    items.forEach((el) => watcher.observe(el))
    return () => watcher.disconnect()
  }, [])
  return null
}
