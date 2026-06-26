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

export default function Shop() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? artworks : artworks.filter((a) => a.category === active);

  return (
    <div>
      <div className="bg-ink text-linen py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-rust text-xs font-bold tracking-[0.2em] uppercase mb-3">Koleksi</p>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Karya Seni untuk Dijual</h1>
          <p className="text-linen/50 mt-3 text-base">
            Setiap karya adalah satu-satunya, telah diautentikasi, dan dikirim dengan sertifikat keaslian.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((art) => (
              <div key={art.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative overflow-hidden">
                  <div
                    className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ background: art.gradient, aspectRatio: "4/5" }}
                  />
                  {art.sold && (
                    <div className="absolute inset-0 bg-ink/55 flex items-center justify-center">
                      <span className="text-linen font-bold text-lg uppercase tracking-widest">Terjual</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 text-ink text-xs font-semibold px-2.5 py-1 rounded-full">
                      {categoryLabels[art.category]}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-ink text-base leading-tight">{art.title}</h3>
                    <span className="text-rust font-bold text-sm shrink-0">
                      Rp {(art.price * 16000).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <p className="text-muted text-sm">{art.artist}</p>
                  <p className="text-muted text-xs mt-0.5">{art.size}</p>
                  <button
                    disabled={art.sold}
                    className={`mt-4 w-full py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      art.sold
                        ? "bg-black/5 text-muted cursor-not-allowed"
                        : "bg-ink text-linen hover:bg-rust"
                    }`}
                  >
                    {art.sold ? "Tidak Tersedia" : "Hubungi untuk Beli"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
