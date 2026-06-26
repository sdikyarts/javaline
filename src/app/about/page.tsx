import Link from "next/link";

const values = [
  {
    icon: "◎",
    title: "Authentic Works Only",
    description:
      "Every artwork is personally verified by our curators before listing. No reproductions, no exceptions.",
  },
  {
    icon: "◈",
    title: "Artist-First Model",
    description:
      "Artists keep 80% of each sale. We believe fair pay enables great art and long careers.",
  },
  {
    icon: "◇",
    title: "Lifetime Provenance",
    description:
      "Each piece comes with a permanent digital record of authorship, exhibitions, and ownership history.",
  },
  {
    icon: "◉",
    title: "White-Glove Delivery",
    description:
      "Specialist art handlers and archival packing for every single shipment, anywhere in the world.",
  },
];

const timeline = [
  {
    year: "2014",
    event:
      "Founded in London with 12 represented artists and a single gallery space in Mayfair.",
  },
  {
    year: "2016",
    event:
      "Launched the online marketplace. Within six months, collectors in 40 countries had made their first purchase.",
  },
  {
    year: "2019",
    event:
      "Reached 1,000 artists on the platform. Opened curatorial offices in New York and Tokyo.",
  },
  {
    year: "2022",
    event:
      "Introduced the Digital Provenance Record — a permanent, verifiable artwork identity issued to every piece sold.",
  },
  {
    year: "2026",
    event:
      "500+ active artists, 2,400+ available works, and a collector community spanning 150 countries.",
  },
];

const decorativeGradients = [
  "linear-gradient(135deg, #0a0520 0%, #2d1b69 40%, #d2b4de 100%)",
  "linear-gradient(135deg, #3d0014 0%, #c0392b 50%, #fce4ec 100%)",
  "linear-gradient(135deg, #050f1c 0%, #2e7d32 55%, #a5d6a7 100%)",
  "linear-gradient(135deg, #1a0a00 0%, #d4841a 55%, #f9e4b7 100%)",
];

export default function About() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-ink text-canvas py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Our Story
          </p>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.04] mb-6">
            Art Should Be<br />
            <span className="text-gold">Lived With</span>
          </h1>
          <p className="text-canvas/50 text-lg leading-relaxed max-w-2xl mx-auto">
            We started Luminia because we believed that original art shouldn&apos;t live only in museums or the homes of a privileged few. It should be discoverable, meaningful, and owned by anyone who falls in love with it.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="bg-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              {decorativeGradients.map((g, i) => (
                <div
                  key={i}
                  className="rounded-2xl"
                  style={{
                    background: g,
                    aspectRatio: i % 2 === 0 ? "1" : "4/3",
                  }}
                />
              ))}
            </div>

            <div>
              <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-4">
                The Mission
              </p>
              <h2 className="text-4xl font-bold text-ink mb-6 leading-tight">
                Connecting Artists With People Who Care
              </h2>
              <p className="text-muted leading-relaxed mb-5">
                The traditional gallery model is broken. Artists struggle to reach buyers. Collectors struggle to find original, meaningful work. Luminia fixes both sides of that equation — with no middlemen, no gatekeepers.
              </p>
              <p className="text-muted leading-relaxed mb-8">
                Our curators travel the world — from studio visits in Berlin to artist residencies in Oaxaca — finding works that deserve to be seen. Then we bring them directly to you.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-ink text-canvas font-semibold px-7 py-3.5 rounded-full hover:bg-gold hover:text-ink transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-ink py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="text-4xl font-bold text-canvas">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="bg-surface rounded-2xl p-8">
                <div className="text-gold text-3xl mb-5">{v.icon}</div>
                <h3 className="text-canvas font-bold text-lg mb-3 leading-snug">
                  {v.title}
                </h3>
                <p className="text-canvas/45 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="bg-canvas py-24">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-3">
              History
            </p>
            <h2 className="text-4xl font-bold text-ink">How We Got Here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-[4.5rem] top-0 bottom-0 w-px bg-black/10" />
            <div className="flex flex-col gap-10">
              {timeline.map((t) => (
                <div key={t.year} className="flex gap-8 items-start">
                  <div className="w-16 shrink-0 text-right pt-0.5">
                    <span className="text-gold font-bold text-sm">{t.year}</span>
                  </div>
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full bg-gold -translate-x-[3px]" />
                    <p className="text-ink/75 text-sm leading-relaxed">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gold py-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-ink mb-4">
            Ready to Find Your Piece?
          </h2>
          <p className="text-ink/65 mb-8 text-lg">
            Browse over 2,400 original works, or speak with a curator to find exactly what you&apos;re looking for.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-ink text-canvas font-semibold px-7 py-3.5 rounded-full hover:bg-surface transition-colors duration-200"
            >
              Browse the Shop
            </Link>
            <Link
              href="/contact"
              className="border-2 border-ink text-ink font-semibold px-7 py-3.5 rounded-full hover:bg-ink hover:text-canvas transition-colors duration-200"
            >
              Talk to a Curator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
