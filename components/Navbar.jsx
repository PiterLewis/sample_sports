"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "/venues", label: "Venues" },
  { href: "/matches", label: "Schedule", live: true },
  { href: "/#why-austria", label: "Why Austria" },
  { href: "/admin", label: "Console" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ink-800/70 border-b border-cream-100/8">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12 h-14 sm:h-16 flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2"
        >
          <span className="font-display text-xl sm:text-2xl tracking-tightest text-cream-100">matchday</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-400 translate-y-[-2px]">/at</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm uppercase tracking-wider text-cream-100/80 hover:text-amber-300 transition-colors flex items-center gap-2"
            >
              {n.label}
              {n.live && <span className="live-dot" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/venues"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-ink-900 bg-amber-400 hover:bg-amber-300 px-5 py-2 transition-colors"
          >
            Reserve
            <span aria-hidden>→</span>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden w-10 h-10 grid place-items-center text-cream-100 -mr-2"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden border-t border-cream-100/10 bg-ink-900/95 backdrop-blur transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-5 py-6 flex flex-col gap-1">
          {NAV.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between py-3 border-b border-cream-100/8 last:border-b-0"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="font-display text-2xl tracking-tightest text-cream-100 group-hover:text-amber-300 transition-colors">
                {n.label}
              </span>
              <span className="flex items-center gap-3">
                {n.live && <span className="live-dot" />}
                <span className="text-amber-400 text-lg">→</span>
              </span>
            </Link>
          ))}
          <Link
            href="/venues"
            onClick={() => setOpen(false)}
            className="btn-primary justify-center mt-5"
          >
            Reserve a venue →
          </Link>
        </nav>
      </div>
    </header>
  );
}
