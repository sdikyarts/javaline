"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <div className="bg-ink text-linen py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-rust text-xs font-bold tracking-[0.2em] uppercase mb-3">Hubungi Kami</p>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Kirim Pesan</h1>
          <p className="text-linen/50 mt-3">
            Seniman, kolektor, atau sekadar ingin tahu? Kami siap membantu.
          </p>
        </div>
      </div>

      <section className="bg-linen py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <dl className="flex flex-col gap-6 mb-10">
              {[
                { label: "Alamat", value: "Jl. Kemang Raya No. 12, Jakarta Selatan 12730" },
                { label: "Email", value: "halo@javaline.id" },
                { label: "Telepon", value: "+62 21 7890 1234" },
                { label: "Jam Operasional", value: "Sen – Jum  09.00 – 17.00 WIB" },
              ].map((c) => (
                <div key={c.label}>
                  <dt className="text-xs font-bold text-muted uppercase tracking-widest mb-1">{c.label}</dt>
                  <dd className="text-ink font-medium">{c.value}</dd>
                </div>
              ))}
            </dl>
            <div
              className="rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #0a1628 0%, #1f618d 45%, #48c9b0 100%)",
                aspectRatio: "16/9",
              }}
            />
          </div>

          <div>
            {submitted ? (
              <div className="bg-rust/10 border border-rust/20 rounded-2xl p-12 text-center">
                <div className="text-rust text-4xl mb-4">✓</div>
                <h3 className="text-ink font-bold text-xl mb-2">Pesan Terkirim!</h3>
                <p className="text-muted text-sm">Kami akan menghubungi Anda dalam satu hari kerja.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase tracking-widest mb-2">Nama Depan</label>
                    <input type="text" required placeholder="Budi" className="w-full border border-cream rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-rust transition-colors bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase tracking-widest mb-2">Nama Belakang</label>
                    <input type="text" required placeholder="Santoso" className="w-full border border-cream rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-rust transition-colors bg-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-widest mb-2">Email</label>
                  <input type="email" required placeholder="budi@contoh.com" className="w-full border border-cream rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-rust transition-colors bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-widest mb-2">Jenis Pertanyaan</label>
                  <select className="w-full border border-cream rounded-xl px-4 py-3 text-sm text-ink bg-white focus:outline-none focus:border-rust transition-colors">
                    <option>Saya seorang kolektor</option>
                    <option>Saya seorang seniman</option>
                    <option>Kemitraan bisnis</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-widest mb-2">Pesan</label>
                  <textarea required rows={5} placeholder="Ceritakan apa yang Anda cari…" className="w-full border border-cream rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-rust transition-colors resize-none bg-white" />
                </div>
                <button type="submit" className="bg-ink text-linen font-semibold py-3.5 rounded-full hover:bg-rust transition-colors">
                  Kirim Pesan
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
