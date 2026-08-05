"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"

import { supabase } from "@/lib/supabase"
import type { Viewer } from "@/lib/auth"

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Programs" },
  { href: "/instructors", label: "Mentors" },
  { href: "/contact", label: "Contact" },
]

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname.startsWith(href)
}

export default function Navigation({ viewer }: { viewer: Viewer | null }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const links = [
    ...publicLinks,
    ...(viewer?.role === "student"
      ? [{ href: "/dashboard", label: "My Learning" }]
      : []),
    ...(viewer?.role === "admin"
      ? [{ href: "/admin", label: "Admin" }]
      : []),
  ]

  async function handleLogout() {
    await supabase.auth.signOut()
    setOpen(false)
    router.replace("/login")
    router.refresh()
  }

  const menuButtonRef =
    useRef<HTMLButtonElement>(null)

  const mobileMenuRef =
    useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key === "Tab") {
        const mobileLinks = Array.from(
          mobileMenuRef.current?.querySelectorAll<HTMLElement>(
            "a"
          ) ?? []
        )

        const first = mobileLinks[0]
        const last =
          mobileLinks[mobileLinks.length - 1]

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault()
          last?.focus()
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown
    )

    document.body.classList.add("menu-open")

    window.requestAnimationFrame(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLElement>("a")
        ?.focus()
    })

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      )

      document.body.classList.remove(
        "menu-open"
      )
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px)"
    )

    const closeAtDesktop = (
      event: MediaQueryListEvent
    ) => {
      if (event.matches) {
        setOpen(false)
      }
    }

    desktop.addEventListener(
      "change",
      closeAtDesktop
    )

    return () => {
      desktop.removeEventListener(
        "change",
        closeAtDesktop
      )
    }
  }, [])

  return (
    <nav
      className="container-page nav-shell"
      aria-label="Primary navigation"
    >
      <Link
        href="/"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <span className="brand-seal">
          <Image
            src="/logo.webp"
            alt="San Pablo Colleges seal"
            width={50}
            height={50}
            priority
          />
        </span>

        <span className="brand-copy">
          <strong>SPC Training Center</strong>

          <small>
            Technology & professional learning
          </small>
        </span>
      </Link>

      <div className="nav-links">
        {links.map((link) => {
          const active = isActive(
            pathname,
            link.href
          )

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                active ? "page" : undefined
              }
              className={
                active ? "nav-link is-active" : "nav-link"
              }
            >
              {active && (
                <div className="nav-indicator" />
              )}
              <span className="nav-link-text">
                {link.label}
              </span>
            </Link>
          )
        })}
      </div>

      {viewer ? (
        <button type="button" className="nav-cta" onClick={() => void handleLogout()}>
          Log out
          <ArrowRight aria-hidden="true" />
        </button>
      ) : (
        <Link href="/login" className="nav-cta">
          Log in
          <ArrowRight aria-hidden="true" />
        </Link>
      )}

      <button
        ref={menuButtonRef}
        type="button"
        className="nav-toggle"
        onClick={() =>
          setOpen((value) => !value)
        }
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={
          open
            ? "Close navigation"
            : "Open navigation"
        }
      >
        <span aria-hidden="true">
          {open ? <X /> : <Menu />}
        </span>
      </button>

      {open && (
        <button
          className="nav-backdrop"
          type="button"
          tabIndex={-1}
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        ref={mobileMenuRef}
        id="mobile-navigation"
        className={`mobile-nav ${
          open ? "is-open" : ""
        }`}
      >
        <p>Navigate</p>

        {links.map((link, index) => {
          const active = isActive(
            pathname,
            link.href
          )

          return (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              aria-current={
                active ? "page" : undefined
              }
              className={
                active ? "is-active" : ""
              }
            >
              <span>
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </span>

              {link.label}
            </Link>
          )
        })}

        {viewer ? (
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            className="mobile-nav-cta"
            onClick={() => void handleLogout()}
          >
            Log out
            <ArrowRight aria-hidden="true" />
          </button>
        ) : (
          <Link href="/signup" tabIndex={open ? 0 : -1} className="mobile-nav-cta">
            Create student account
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  )
}
