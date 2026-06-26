import Link from "next/link";

const columns = [
  {
    heading: "Explore",
    links: [
      { href: "/gallery", label: "Gallery" },
      { href: "/shop", label: "Shop Originals" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Collect",
    links: [
      { href: "/shop", label: "Original Works" },
      { href: "/shop", label: "Limited Prints" },
      { href: "/shop", label: "Commissions" },
      { href: "/contact", label: "Art Advisory" },
    ],
  },
  {
    heading: "Support",
    links: [
      { href: "/contact", label: "FAQ" },
      { href: "/contact", label: "Shipping & Returns" },
      { href: "/contact", label: "Authenticity Guarantee" },
      { href: "/contact", label: "Press Kit" },
    ],
  },
];

function PaletteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d0b18" strokeWidth="2.2">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10 1.1 0 2-.9 2-2v-.5c0-.55.45-1 1-1h1c3.31 0 6-2.69 6-6 0-5.52-4.48-10-10-10z" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="#0d0b18" />
      <circle cx="15.5" cy="8.5" r="1.5" fill="#0d0b18" />
      <circle cx="8.5" cy="14.5" r="1.5" fill="#0d0b18" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-md bg-gold flex items-center justify-center shrink-0">
                <PaletteIcon />
              </div>
              <span className="font-bold text-lg">Luminia</span>
            </div>
            <p className="text-canvas/40 text-sm leading-relaxed">
              The world&apos;s premier destination for discovering and collecting extraordinary original art.
            </p>
            <div className="flex gap-3 mt-6">
              {["IG", "TW", "PI"].map((s) => (
                <div
                  key={s}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-canvas/30 hover:border-gold hover:text-gold text-xs font-semibold cursor-pointer transition-colors"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="font-semibold text-gold text-xs uppercase tracking-widest mb-5">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-canvas/40 hover:text-canvas text-sm transition-colors duration-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-canvas/25 text-xs">
            © 2026 Luminia Art Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((label) => (
              <Link
                key={label}
                href="/contact"
                className="text-canvas/25 hover:text-canvas/50 text-xs transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
