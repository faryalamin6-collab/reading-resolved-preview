"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"

// Scroll in motion for every page. Headings, intro text, photos and the items
// of each grid or list fade in and rise into place, one after another, as they
// reach the screen. Elements marked rr-reveal in the page code are included.
// The page is scanned again whenever it changes, so pages opened from the menu,
// links, or the back and forward buttons animate too. Without this script, or
// if it fails, everything simply shows as normal.

const SKIP = "header, footer, nav, form, iframe, [data-rr-calendar], [data-rr-static]"

function tagPage(skipOnScreen: boolean): HTMLElement[] {
  const main = document.querySelector("main")
  if (!main) return []
  const tagged = new Set<HTMLElement>()
  const isFixed = (el: HTMLElement) => {
    const p = getComputedStyle(el).position
    return p === "fixed" || p === "sticky"
  }
  const add = (el: Element | null, kind?: "img") => {
    if (!(el instanceof HTMLElement)) return
    if (el.closest(SKIP) || el.closest(".rr-done")) return
    if (el.parentElement?.closest(".rr-auto, .rr-reveal")) return
    if (el.querySelector(".rr-auto, .rr-reveal")) return
    if (isFixed(el)) return
    if (!el.classList.contains("rr-reveal")) {
      // On the very first load, leave what is already on screen as it is, so
      // nothing that has already been seen disappears and comes back.
      if (skipOnScreen && el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add("rr-auto")
    }
    if (kind === "img") el.classList.add("rr-img")
    tagged.add(el)
  }

  main.querySelectorAll("section").forEach((section) => {
    // Headings, the small label above them and the paragraph under them
    section.querySelectorAll("h1, h2").forEach((h) => {
      const prev = h.previousElementSibling
      if (prev && prev.tagName === "P" && (prev.textContent || "").length < 60) add(prev)
      add(h)
      let next = h.nextElementSibling
      for (let i = 0; next && i < 2; i++, next = next.nextElementSibling) {
        if (next.tagName === "P") add(next)
      }
    })
    // Items of grids and lists (cards come in whole, one after another)
    section.querySelectorAll(".grid, ul, ol").forEach((list) => {
      if (list.children.length < 2) return
      Array.from(list.children).forEach((kid) => add(kid))
    })
    // Photos not already inside a card
    section.querySelectorAll("img").forEach((img) => {
      const box = img.closest("figure") || img.parentElement
      add(box, "img")
    })
  })
  // Anything marked rr-reveal in the page code
  document.querySelectorAll<HTMLElement>(".rr-reveal:not(.rr-done)").forEach((el) => tagged.add(el))
  return Array.from(tagged)
}

export function RevealObserver() {
  const pathname = usePathname()
  const firstRun = useRef(true)

  // Runs before the browser paints a newly opened page, so its items start
  // hidden and play in instead of flashing.
  useLayoutEffect(() => {
    const root = document.documentElement
    if (!("IntersectionObserver" in window)) {
      root.classList.remove("rr-js")
      return
    }
    root.classList.add("rr-js", "rr-ready")
    const skipOnScreen = firstRun.current
    firstRun.current = false

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timers: number[] = []

    const finish = (el: HTMLElement, delay: number) => {
      // Once the motion has played, hand the element back to its own styles
      timers.push(
        window.setTimeout(() => {
          el.classList.add("rr-done")
          el.classList.remove("rr-in")
        }, delay + (reduce ? 500 : 950)),
      )
    }

    const watcher = new IntersectionObserver(
      (entries) => {
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        arriving.forEach((el, i) => {
          watcher.unobserve(el)
          // A group (like a checklist) plays all its items one after another
          // as soon as the group reaches the screen
          if (el.hasAttribute("data-rr-group")) {
            el.querySelectorAll<HTMLElement>(":scope > .rr-reveal, :scope > .rr-auto").forEach((kid, k) => {
              if (kid.classList.contains("rr-done")) return
              const own = parseInt(getComputedStyle(kid).getPropertyValue("--d") || "", 10)
              const d = Number.isFinite(own) ? own : k * 120
              kid.style.setProperty("--d", `${d}ms`)
              kid.classList.add("rr-in")
              finish(kid, d)
            })
            return
          }
          const own = parseInt(getComputedStyle(el).getPropertyValue("--d") || "", 10)
          const delay = Number.isFinite(own) ? own : Math.min(i * 90, 540)
          el.style.setProperty("--d", `${delay}ms`)
          el.classList.add("rr-in")
          finish(el, delay)
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    )

    const watched = new WeakSet<Element>()
    const scan = (skip = false) => {
      tagPage(skip).forEach((el) => {
        if (watched.has(el)) return
        if (el.parentElement?.closest("[data-rr-group]")) return
        watched.add(el)
        watcher.observe(el)
      })
      document.querySelectorAll("main [data-rr-group]").forEach((group) => {
        if (watched.has(group)) return
        watched.add(group)
        watcher.observe(group)
      })
    }
    scan(skipOnScreen)

    // A page opened from the menu can arrive a moment after this runs, and it
    // brings a new main element, so watch the whole page for changes and scan
    // again whenever something new shows up.
    let pending = 0
    const rescan = () => {
      window.clearTimeout(pending)
      pending = window.setTimeout(() => scan(skipOnScreen), 100)
    }
    const mutations = new MutationObserver((records) => {
      // A new page or section: tag it straight away, before it is painted
      const bigChange = records.some((r) =>
        Array.from(r.addedNodes).some(
          (n) => n instanceof HTMLElement && (n.tagName === "MAIN" || n.tagName === "SECTION" || !!n.querySelector?.("main, section")),
        ),
      )
      if (bigChange) scan(skipOnScreen)
      else rescan()
    })
    mutations.observe(document.body, { childList: true, subtree: true })
    const later = [150, 500, 1200].map((t) => window.setTimeout(() => scan(skipOnScreen), t))
    window.addEventListener("scroll", rescan, { passive: true })

    // Safety net: anything on screen that has not appeared after a moment is shown
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".rr-auto:not(.rr-in):not(.rr-done), .rr-reveal:not(.rr-in):not(.rr-done)").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom > 0 && r.top < window.innerHeight) {
          el.classList.add("rr-in")
          finish(el, 0)
        }
      })
    }, 2500)

    return () => {
      watcher.disconnect()
      mutations.disconnect()
      window.removeEventListener("scroll", rescan)
      later.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(pending)
      window.clearTimeout(safety)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [pathname])

  return null
}
