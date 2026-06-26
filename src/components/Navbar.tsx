"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Discover" },
  { href: "/gallery", label: "Gallery" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function PaletteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d0b18" strokeWidth="2.2">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10 1.1 0 2-.9 2-2v-.5c0-.55.45-1 1-1h1c3.31 0 6-2.69 6-6 0-5.52-4.48-10-10-10z" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="#0d0b18" />
      <circle cx="15.5" cy="8.5" r="1.5" fill="#0d0b18" />
      <circle cx="8.5" cy="14.5" r="1.5" fill="#0d0b18" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-ink sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center shrink-0">
              <PaletteIcon />
            </div>
            <span className="text-canvas font-bold text-xl tracking-tight">Luminia</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-canvas/60 hover:text-gold text-sm font-medium transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/shop"
              className="bg-gold text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gold-light transition-colors duration-200"
            >
              Explore Collection
            </Link>
          </div>

          <button
            className="md:hidden text-canvas p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-6 border-t border-white/10 pt-4 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-canvas/60 hover:text-gold text-sm font-medium transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/shop"
              className="bg-gold text-ink text-sm font-semibold px-5 py-2.5 rounded-full text-center mt-2"
              onClick={() => setOpen(false)}
            >
              Explore Collection
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
