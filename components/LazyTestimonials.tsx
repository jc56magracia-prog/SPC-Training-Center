"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"

const CircularTestimonialsDemo = dynamic(
  () =>
    import("@/components/ui/circular-testimonials-demo").then(
      (module) => module.CircularTestimonialsDemo,
    ),
  {
    ssr: false,
    loading: () => <TestimonialSkeleton />,
  },
)

function TestimonialSkeleton() {
  return (
    <div
      className="grid min-h-[34rem] w-full max-w-6xl gap-10 rounded-[1.75rem] border border-blue-300/10 bg-slate-950/50 p-8 md:grid-cols-2"
      aria-hidden="true"
    >
      <div className="rounded-3xl bg-slate-800/80" />
      <div className="grid content-center gap-5">
        <div className="h-7 w-44 rounded bg-slate-800" />
        <div className="h-4 w-28 rounded bg-slate-800/70" />
        <div className="h-28 rounded-xl bg-slate-800/60" />
      </div>
    </div>
  )
}

export default function LazyTestimonials() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root || shouldLoad) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin: "600px 0px" },
    )

    observer.observe(root)
    return () => observer.disconnect()
  }, [shouldLoad])

  return (
    <div ref={rootRef} className="w-full">
      {shouldLoad ? <CircularTestimonialsDemo /> : <TestimonialSkeleton />}
    </div>
  )
}
