"use client";

import { useState } from "react";
import { artworks, categories } from "@/data/artworks";

export default function Gallery() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? artworks : artworks.filter((a) => a.category === active);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-ink text-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Explore
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">The Gallery</h1>
          <p className="text-canvas/50 mt-4 max-w-lg text-lg leading-relaxed">
            Over 2,400 original works by artists from across the globe. Filter by style to find your next favourite.
          </p>
        </div>
      </section>

      {/* ── Filter Bar ── */}
      <div className="bg-canvas border-b border-black/10 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-none">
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

      {/* ── Grid ── */}
      <section className="bg-canvas py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-muted text-sm mb-8">
            Showing {filtered.length} work{filtered.length !== 1 ? "s" : ""}
            {active !== "All" ? ` in ${active}` : ""}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
            {filtered.map((art) => (
              <div key={art.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl mb-3">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "3/4" }}
                  />
                  {art.sold && (
                    <div className="absolute top-3 right-3 bg-ink/80 backdrop-blur-sm text-canvas text-xs font-semibold px-2.5 py-1 rounded-full">
                      Sold
                    </div>
                  )}
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-ink text-sm leading-snug">{art.title}</h3>
                <p className="text-muted text-xs mt-0.5">{art.artist}</p>
                <p className="text-muted text-xs mt-0.5">
                  {art.size} &middot; {art.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
