"use client"

import { usePathname } from "next/navigation"

import type { Viewer } from "@/lib/auth"
import Footer from "@/components/Footer"
import Header from "@/components/header"

const AUTH_ROUTES = new Set(["/login", "/signup"])

export default function SiteShell({
  children,
  viewer,
}: {
  children: React.ReactNode
  viewer: Viewer | null
}) {
  const pathname = usePathname()
  const isAuthRoute = AUTH_ROUTES.has(pathname)

  return (
    <>
      {!isAuthRoute && (
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
      )}
      {!isAuthRoute && <Header viewer={viewer} />}
      <main
        id="main-content"
        tabIndex={-1}
        className={isAuthRoute ? undefined : "page-enter"}
      >
        {children}
      </main>
      {!isAuthRoute && <Footer />}
    </>
  )
}
