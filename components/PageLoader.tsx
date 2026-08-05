"use client"

import { useEffect, useState } from "react"

function MonitorIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="6"
        width="28"
        height="18"
        rx="3"
        stroke="#ffffff"
        strokeWidth="1.5"
        fill="none"
      />
      <rect x="8" y="10" width="20" height="10" rx="1" fill="#ffffff" fillOpacity="0.15" />
      <line x1="14" y1="28" x2="22" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="24" x2="18" y2="28" stroke="#ffffff" strokeWidth="1.5" />
      <path
        d="M18 12 C18 12 14 14 14 16"
        stroke="rgba(255, 255, 255, 0.82)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M18 12 C18 12 22 14 22 16"
        stroke="rgba(255, 255, 255, 0.82)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M18 10 C18 10 12 13 12 17"
        stroke="rgba(255, 255, 255, 0.82)"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M18 10 C18 10 24 13 24 17"
        stroke="rgba(255, 255, 255, 0.82)"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
    </svg>
  )
}

export default function PageLoader() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#030303" }}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Soft radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Scanner container */}
      <div className="relative mb-8 h-28 w-28 sm:h-36 sm:w-36">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full loader-ring-outer"
          style={{
            border: "1.5px solid rgba(255,255,255,0.2)",
            animation: reducedMotion ? "none" : "loader-rotate 1.8s linear infinite",
          }}
        >
          <div
            className="absolute left-1/2 top-0 h-1.5 w-[1.5px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: "#ffffff" }}
          />
          <div
            className="absolute bottom-0 left-1/2 h-1.5 w-[1.5px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: "#ffffff", opacity: 0.4 }}
          />
        </div>

        {/* Inner ring */}
        <div
          className="absolute inset-3 rounded-full sm:inset-4"
          style={{
            border: "1.5px solid rgba(255,255,255,0.35)",
            animation: reducedMotion ? "none" : "loader-rotate-reverse 1.8s linear infinite",
          }}
        >
          <div
            className="absolute left-1/2 top-0 h-1 w-[1px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.82)" }}
          />
        </div>

        {/* Scan line */}
        <div
          className="absolute left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ffffff, transparent)",
            boxShadow: "0 0 12px 2px rgba(255,255,255,0.5), 0 0 24px 4px rgba(255,255,255,0.15)",
            animation: reducedMotion ? "none" : "loader-scan 1.4s ease-in-out infinite",
          }}
        />

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <MonitorIcon />
        </div>
      </div>

      {/* Pulsing dots */}
      <div className="mb-4 flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: "#ffffff",
              animation: reducedMotion
                ? "loader-dot-static 0.9s ease-in-out infinite"
                : `loader-dot-pulse 0.9s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Loading text */}
      <p
        className="text-xs font-medium tracking-[0.2em] uppercase"
        style={{ color: "rgba(255,255,255,0.5)" }}
      >
        Loading page
      </p>
    </div>
  )
}
