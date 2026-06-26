import Link from "next/link";
import { artworks } from "@/data/artworks";

const featured = [artworks[0], artworks[6], artworks[3]];

const heroArt = [artworks[0], artworks[2], artworks[3]];

const styleCategories = [
  {
    name: "Abstract",
    description: "Bold, expressive works that transcend literal representation",
    gradient: "linear-gradient(135deg, #0a0520 0%, #2d1b69 40%, #9b59b6 80%, #d2b4de 100%)",
  },
  {
    name: "Portrait",
    description: "Intimate studies of human form and inner emotion",
    gradient: "linear-gradient(135deg, #3d0010 0%, #8b0a30 40%, #e74c7a 75%, #fce4ec 100%)",
  },
  {
    name: "Landscape",
    description: "Vast vistas and intimate moments drawn from nature",
    gradient: "linear-gradient(135deg, #050f1c 0%, #0a2518 40%, #2e7d32 75%, #a5d6a7 100%)",
  },
  {
    name: "Mixed Media",
    description: "Where traditional craft meets contemporary expression",
    gradient: "linear-gradient(135deg, #1a0a00 0%, #5d2205 40%, #d4841a 75%, #f9e4b7 100%)",
  },
];

const stats = [
  { value: "500+", label: "Artists Worldwide" },
  { value: "2,400", label: "Original Works" },
  { value: "150+", label: "Countries Served" },
  { value: "12 yrs", label: "In the Market" },
];

const testimonials = [
  {
    quote:
      "Luminia helped me find an artist I never would have discovered otherwise. The curation is simply extraordinary.",
    name: "Charlotte Davies",
    role: "Art Collector, London",
  },
  {
    quote:
      "From browsing to owning my piece — completely seamless. The certificate of authenticity arrived the next morning.",
    name: "Rafael Sousa",
    role: "Interior Designer, São Paulo",
  },
  {
    quote:
      "I've bought three pieces through Luminia. Each one has become a conversation starter and a daily source of joy.",
    name: "Yuki Tanaka",
    role: "Architect, Tokyo",
  },
];

export default function Home() {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="bg-ink text-canvas">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6">
              Fine Art Marketplace
            </p>
            <h1 className="text-5xl lg:text-[4.5rem] font-extrabold leading-[1.04] tracking-tight mb-8">
              Discover Art<br />
              <span className="text-gold">That Moves</span><br />
              You
            </h1>
            <p className="text-canvas/55 text-lg leading-relaxed max-w-md mb-10">
              Luminia connects collectors with the world&apos;s most exciting original artworks. Every piece is personally vetted, authenticated, and shipped with care.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-gold text-ink font-semibold px-7 py-3.5 rounded-full hover:bg-gold-light transition-colors duration-200"
              >
                Browse Collection
              </Link>
              <Link
                href="/about"
                className="border border-canvas/20 text-canvas font-semibold px-7 py-3.5 rounded-full hover:border-canvas/50 transition-colors duration-200"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div
              className="col-span-2 rounded-2xl"
              style={{ background: heroArt[0].gradient, aspectRatio: "16/8" }}
            />
            <div
              className="rounded-xl aspect-square"
              style={{ background: heroArt[1].gradient }}
            />
            <div
              className="rounded-xl aspect-square"
              style={{ background: heroArt[2].gradient }}
            />
          </div>
        </div>
      </section>

      {/* ── Featured Works ────────────────────────────── */}
      <section className="bg-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-3">
                Handpicked
              </p>
              <h2 className="text-4xl font-bold text-ink">Featured Works</h2>
            </div>
            <Link
              href="/gallery"
              className="text-gold font-semibold text-sm hover:underline hidden md:block"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featured.map((art) => (
              <div key={art.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "3/4" }}
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/35 transition-colors duration-300 flex items-center justify-center">
                    <Link
                      href="/gallery"
                      className="opacity-0 group-hover:opacity-100 bg-canvas text-ink text-sm font-semibold px-5 py-2.5 rounded-full transition-opacity duration-300"
                    >
                      View Piece
                    </Link>
                  </div>
                </div>
                <h3 className="font-bold text-ink text-lg leading-tight">{art.title}</h3>
                <p className="text-muted text-sm mt-0.5">{art.artist}</p>
                <p className="text-gold font-semibold mt-1">
                  ${art.price.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse by Style ───────────────────────────── */}
      <section className="bg-ink py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Discover
            </p>
            <h2 className="text-4xl font-bold text-canvas">Browse by Style</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {styleCategories.map((cat) => (
              <Link
                key={cat.name}
                href="/gallery"
                className="group relative overflow-hidden rounded-2xl cursor-pointer block"
                style={{ aspectRatio: "3/4" }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                  style={{ background: cat.gradient }}
                />
                <div className="absolute inset-0 bg-ink/25 group-hover:bg-ink/5 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-canvas font-bold text-xl mb-1.5">{cat.name}</h3>
                  <p className="text-canvas/55 text-xs leading-relaxed">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────── */}
      <section className="bg-gold py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-ink text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl lg:text-5xl font-extrabold tracking-tight">{s.value}</p>
                <p className="text-ink/65 text-sm font-medium mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────── */}
      <section className="bg-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Collectors Say
            </p>
            <h2 className="text-4xl font-bold text-ink">Trusted by Thousands</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm">
                <p className="text-gold text-4xl font-serif leading-none mb-4">&ldquo;</p>
                <p className="text-ink/75 text-sm leading-relaxed mb-6">{t.quote}</p>
                <div>
                  <p className="font-semibold text-ink text-sm">{t.name}</p>
                  <p className="text-muted text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ────────────────────────────────── */}
      <section className="bg-ink py-24">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Stay Connected
          </p>
          <h2 className="text-4xl font-bold text-canvas mb-4">
            Never Miss a New Work
          </h2>
          <p className="text-canvas/45 text-lg mb-10">
            Be the first to see new arrivals, artist spotlights, and exclusive collector events.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-surface border border-white/10 text-canvas placeholder:text-canvas/25 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              className="bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-gold-light transition-colors text-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
