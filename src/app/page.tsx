import Link from "next/link";
import { artworks } from "@/data/artworks";

const featured = artworks.slice(0, 6);

export default function Home() {
  return (
    <div>
      {/* ── Banner Bisnis ────────────────────────────── */}
      <section className="bg-ink text-linen overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Teks */}
          <div>
            <p className="text-rust text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Galeri & Marketplace Seni Rupa
            </p>
            <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-2">
              JAVALINE
            </h1>
            <div className="w-16 h-1 bg-rust mb-7" />
            <p className="text-linen/60 text-lg leading-relaxed max-w-sm mb-10">
              Temukan dan koleksi karya seni orisinal dari seniman-seniman terbaik Indonesia.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" className="bg-rust text-linen font-semibold px-7 py-3.5 rounded-full hover:bg-rust-light transition-colors">
                Lihat Koleksi
              </Link>
              <Link href="/about" className="border border-linen/20 text-linen font-semibold px-7 py-3.5 rounded-full hover:border-linen/50 transition-colors">
                Tentang Kami
              </Link>
            </div>
          </div>

          {/* Karya seni (3 panel) */}
          <div className="grid grid-cols-5 grid-rows-2 gap-3 h-80 lg:h-96">
            <div
              className="col-span-3 row-span-2 rounded-2xl"
              style={{ background: artworks[0].gradient }}
            />
            <div
              className="col-span-2 rounded-xl"
              style={{ background: artworks[2].gradient }}
            />
            <div
              className="col-span-2 rounded-xl"
              style={{ background: artworks[3].gradient }}
            />
          </div>
        </div>
      </section>

      {/* ── Karya Pilihan ────────────────────────────── */}
      <section className="bg-linen py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-2">
                Pilihan Kami
              </p>
              <h2 className="text-3xl font-bold text-ink">Karya Unggulan</h2>
            </div>
            <Link href="/gallery" className="text-rust font-semibold text-sm hover:underline hidden sm:block">
              Lihat Semua →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
            {featured.map((art) => (
              <div key={art.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-3">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "3/4" }}
                  />
                </div>
                <h3 className="font-semibold text-ink text-sm leading-snug">{art.title}</h3>
                <p className="text-muted text-xs mt-0.5">{art.artist}</p>
                <p className="text-rust font-semibold text-sm mt-1">
                  Rp {(art.price * 16000).toLocaleString("id-ID")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="bg-rust py-16">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-linen mb-3">
            Siap Memiliki Karya Seni Impian Anda?
          </h2>
          <p className="text-linen/65 mb-8">
            Setiap karya dilengkapi sertifikat keaslian dan dikirim langsung ke tangan Anda.
          </p>
          <Link href="/shop" className="inline-block bg-linen text-rust font-bold px-8 py-3.5 rounded-full hover:bg-cream transition-colors">
            Belanja Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
