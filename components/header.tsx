"use client";
import { useEffect, useState } from "react";
import Navigation from "./Navigation";
import type { Viewer } from "@/lib/auth";

export default function Header({ viewer }: { viewer: Viewer | null }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="header-enter sticky top-0 z-50 px-3 pt-3">
      <div className={`header-surface ${scrolled ? "is-scrolled" : ""}`}>
        <Navigation viewer={viewer} />
      </div>
      {scrolled && <div className="header-glow-line" />}
    </header>
  );
}
