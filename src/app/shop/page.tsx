"use client";

import { useState } from "react";
import { artworks, categories } from "@/data/artworks";

export default function Shop() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? artworks : artworks.filter((a) => a.category === active);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-ink text-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Collect
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">
            Original Art for Sale
          </h1>
          <p className="text-canvas/50 mt-4 max-w-lg text-lg leading-relaxed">
            Every piece is one-of-a-kind, personally authenticated, and shipped with a certificate of provenance.
          </p>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <div className="bg-surface border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-6 items-center text-canvas/40 text-xs font-medium">
            {[
              "✓  Certificate of Authenticity",
              "✓  Specialist Art Handling",
              "✓  14-Day Returns",
              "✓  Worldwide Shipping",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="bg-canvas border-b border-black/10 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  active === cat
                    ? "bg-ink text-canvas"
                    : "text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products ── */}
      <section className="bg-canvas py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((art) => (
              <div
                key={art.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="relative overflow-hidden">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "4/5" }}
                  />
                  {art.sold && (
                    <div className="absolute inset-0 bg-ink/55 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="text-canvas font-bold text-xl uppercase tracking-[0.15em]">
                        Sold
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-ink text-xs font-semibold px-2.5 py-1 rounded-full">
                      {art.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-ink text-lg leading-tight">
                      {art.title}
                    </h3>
                    <span className="text-gold font-bold text-lg shrink-0">
                      ${art.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-muted text-sm">{art.artist}</p>
                  <p className="text-muted text-xs mt-0.5">{art.size}</p>

                  <button
                    disabled={art.sold}
                    className={`mt-5 w-full py-3 rounded-full text-sm font-semibold transition-colors duration-200 ${
                      art.sold
                        ? "bg-black/5 text-muted cursor-not-allowed"
                        : "bg-ink text-canvas hover:bg-gold hover:text-ink"
                    }`}
                  >
                    {art.sold ? "No Longer Available" : "Enquire to Purchase"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-ink py-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Need Guidance?
          </p>
          <h2 className="text-3xl font-bold text-canvas mb-4">
            Our Curators Are Here to Help
          </h2>
          <p className="text-canvas/45 mb-8">
            Not sure where to start? Our art advisory team will help you find the perfect piece for your space and budget.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gold text-ink font-semibold px-8 py-3.5 rounded-full hover:bg-gold-light transition-colors duration-200"
          >
            Speak with a Curator
          </a>
        </div>
      </section>
    </div>
  );
}
