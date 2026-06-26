"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/gallery", label: "Galeri" },
  { href: "/shop", label: "Toko" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-ink border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-rust flex items-center justify-center text-linen font-black text-xs tracking-wider">
              JV
            </div>
            <span className="text-linen font-bold text-lg tracking-tight">Javaline</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-linen/55 hover:text-linen text-sm font-medium transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/shop" className="hidden md:inline-block bg-rust text-linen text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-rust-light transition-colors">
            Jelajahi Koleksi
          </Link>

          <button className="md:hidden text-linen" onClick={() => setOpen(!open)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>) : (<><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></>)}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-white/10 pt-4 pb-6 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-linen/55 hover:text-linen text-sm font-medium" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href="/shop" className="bg-rust text-linen text-sm font-semibold px-5 py-2.5 rounded-full text-center mt-2" onClick={() => setOpen(false)}>
              Jelajahi Koleksi
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
