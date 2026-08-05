"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useCallback } from "react"

const revealSelector = [
  "[data-reveal]",
  "[data-reveal-group] > *",
  ".reveal",
  ".fade-up",
  ".fade-in",
  ".slide-left",
  ".slide-right",
  ".scale-in",
  ".stagger > *",
  ".stagger-words > *",
].join(",")

export default function ScrollExperience() {
  const pathname = usePathname()
  const observerRef = useRef<IntersectionObserver | null>(null)

  const observeNewElements = useCallback((scope: ParentNode = document) => {
    if (!observerRef.current) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const revealElements = Array.from(
      scope.querySelectorAll<HTMLElement>(revealSelector),
    )

    if (scope instanceof HTMLElement && scope.matches(revealSelector)) {
      revealElements.unshift(scope)
    }

    revealElements.forEach((element) => {
      if (element.classList.contains("is-visible")) return

      if (reducedMotion.matches) element.classList.add("is-visible")
      else observerRef.current?.observe(element)
    })
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    root.classList.toggle("motion-ready", !reducedMotion.matches)

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("is-visible")
          revealObserver.unobserve(entry.target)
        })
      },
      { rootMargin: "0px", threshold: 0.08 },
    )
    observerRef.current = revealObserver

    const initialFrame = window.requestAnimationFrame(() => {
      observeNewElements()
    })

    const handleMotionPreference = () => {
      root.classList.toggle("motion-ready", !reducedMotion.matches)
      if (!reducedMotion.matches) return

      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        element.classList.add("is-visible")
        revealObserver.unobserve(element)
      })
    }

    reducedMotion.addEventListener("change", handleMotionPreference)

    return () => {
      window.cancelAnimationFrame(initialFrame)
      revealObserver.disconnect()
      observerRef.current = null
      root.classList.remove("motion-ready")
      reducedMotion.removeEventListener("change", handleMotionPreference)
    }
  }, [observeNewElements])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      observeNewElements()
    })

    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [pathname, observeNewElements])

  return null
}
