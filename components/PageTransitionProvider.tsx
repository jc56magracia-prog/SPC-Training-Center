"use client"

import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import PageLoader from "./PageLoader"

const MIN_LOADER_MS = 500

export default function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const prevPath = useRef(pathname)
  const minTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  useEffect(() => {
    if (prevPath.current === pathname) return
    prevPath.current = pathname

    if (reducedMotion) return

    if (minTimer.current) clearTimeout(minTimer.current)

    setIsLoading(true)
    minTimer.current = setTimeout(() => setIsLoading(false), MIN_LOADER_MS)

    return () => {
      if (minTimer.current) clearTimeout(minTimer.current)
    }
  }, [pathname, reducedMotion])

  return (
    <>
      {isLoading && <PageLoader />}
      {children}
    </>
  )
}
