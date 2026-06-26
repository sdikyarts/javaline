import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-linen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded bg-rust flex items-center justify-center text-linen font-black text-xs">
                JV
              </div>
              <span className="font-bold text-lg">Javaline</span>
            </div>
            <p className="text-linen/40 text-sm leading-relaxed">
              Galeri dan marketplace seni rupa orisinal terpercaya di Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="text-rust text-xs font-bold uppercase tracking-widest mb-4">Jelajahi</h4>
              <ul className="flex flex-col gap-3">
                {[
                  { href: "/gallery", label: "Galeri" },
                  { href: "/shop", label: "Toko" },
                  { href: "/about", label: "Tentang Kami" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-linen/40 hover:text-linen text-sm transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-rust text-xs font-bold uppercase tracking-widest mb-4">Bantuan</h4>
              <ul className="flex flex-col gap-3">
                {[
                  { href: "/contact", label: "Hubungi Kami" },
                  { href: "/contact", label: "Pengiriman" },
                  { href: "/contact", label: "Garansi Keaslian" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-linen/40 hover:text-linen text-sm transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-linen/25 text-xs">© 2026 Javaline. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-5">
            {["Privasi", "Syarat & Ketentuan"].map((l) => (
              <Link key={l} href="/contact" className="text-linen/25 hover:text-linen/50 text-xs transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
