"use client";

import { useState } from "react";
import { artworks, categories } from "@/data/artworks";

const categoryLabels: Record<string, string> = {
  All: "Semua",
  Abstract: "Abstrak",
  Portrait: "Potret",
  Landscape: "Lanskap",
  "Mixed Media": "Media Campuran",
};

export default function Gallery() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? artworks : artworks.filter((a) => a.category === active);

  return (
    <div>
      <div className="bg-ink text-linen py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-rust text-xs font-bold tracking-[0.2em] uppercase mb-3">Jelajahi</p>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Galeri</h1>
          <p className="text-linen/50 mt-3 text-base">
            Lebih dari 2.400 karya orisinal dari seniman di seluruh dunia.
          </p>
        </div>
      </div>

      <div className="bg-surface border-b border-cream sticky top-[4.5rem] z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  active === cat ? "bg-ink text-linen" : "text-muted hover:text-ink"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-linen py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-muted text-xs mb-6">
            Menampilkan {filtered.length} karya{active !== "All" ? ` dalam ${categoryLabels[active]}` : ""}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((art) => (
              <div key={art.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl mb-3">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "3/4" }}
                  />
                  {art.sold && (
                    <div className="absolute top-2 right-2 bg-ink/80 text-linen text-xs font-semibold px-2 py-1 rounded-full">
                      Terjual
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-ink text-sm">{art.title}</h3>
                <p className="text-muted text-xs">{art.artist}</p>
                <p className="text-muted text-xs">{art.size}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
