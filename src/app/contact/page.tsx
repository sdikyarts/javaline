"use client";

import { useState } from "react";

const contactInfo = [
  { label: "Address", value: "14 Cork Street, Mayfair, London W1S 3JG" },
  { label: "Email", value: "hello@luminia.art" },
  { label: "Phone", value: "+44 20 7123 4567" },
  { label: "Gallery Hours", value: "Mon – Fri  9 am – 6 pm GMT" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-ink text-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Reach Out
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">Get in Touch</h1>
          <p className="text-canvas/50 mt-4 max-w-lg text-lg leading-relaxed">
            Whether you&apos;re an artist looking to list your work, or a collector with a question — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="bg-canvas py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: info + decorative art */}
            <div>
              <h2 className="text-2xl font-bold text-ink mb-8">Find Us</h2>
              <dl className="flex flex-col gap-7 mb-12">
                {contactInfo.map((c) => (
                  <div key={c.label}>
                    <dt className="text-xs font-bold text-muted uppercase tracking-[0.15em] mb-1">
                      {c.label}
                    </dt>
                    <dd className="text-ink font-medium">{c.value}</dd>
                  </div>
                ))}
              </dl>

              <div
                className="rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #0a1628 0%, #1f618d 40%, #48c9b0 75%, #a9cce3 100%)",
                  aspectRatio: "16/9",
                }}
              />

              <p className="text-muted text-xs mt-4 leading-relaxed">
                Our Mayfair gallery is open for private viewings by appointment. We also host monthly collector evenings — join our mailing list to be invited.
              </p>
            </div>

            {/* Right: form */}
            <div>
              <h2 className="text-2xl font-bold text-ink mb-8">Send a Message</h2>

              {submitted ? (
                <div className="bg-gold/10 border border-gold/30 rounded-2xl p-12 text-center">
                  <div className="text-gold text-5xl mb-4 font-serif">&ldquo;</div>
                  <h3 className="text-ink font-bold text-xl mb-2">Message Received</h3>
                  <p className="text-muted text-sm">
                    We&apos;ll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-muted uppercase tracking-[0.15em] mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Emma"
                        className="w-full border border-black/10 rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted uppercase tracking-[0.15em] mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Clarke"
                        className="w-full border border-black/10 rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-muted uppercase tracking-[0.15em] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="emma@example.com"
                      className="w-full border border-black/10 rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-muted uppercase tracking-[0.15em] mb-2">
                      Enquiry Type
                    </label>
                    <select className="w-full border border-black/10 rounded-xl px-4 py-3.5 text-sm text-ink bg-white focus:outline-none focus:border-gold transition-colors">
                      <option>I&apos;m a collector</option>
                      <option>I&apos;m an artist</option>
                      <option>Corporate / Interior Design</option>
                      <option>Press &amp; Media</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-muted uppercase tracking-[0.15em] mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us what you're looking for…"
                      className="w-full border border-black/10 rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-ink text-canvas font-semibold py-3.5 rounded-full hover:bg-gold hover:text-ink transition-colors duration-200"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Strip ── */}
      <section className="bg-ink py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Common Questions
          </p>
          <h2 className="text-3xl font-bold text-canvas mb-12">
            What Collectors Ask Us
          </h2>
          <div className="flex flex-col gap-6 text-left">
            {[
              {
                q: "How is authenticity guaranteed?",
                a: "Every work on Luminia is personally reviewed by a curator before listing. Each purchase includes a physical Certificate of Authenticity and a permanent Digital Provenance Record.",
              },
              {
                q: "Can I return a piece if it doesn't suit my space?",
                a: "Yes — we offer a 14-day return window on all works. Our team will arrange specialist collection at no extra cost to you.",
              },
              {
                q: "Do you offer art advisory services?",
                a: "Absolutely. Our curatorial team provides complimentary advisory sessions for collectors looking to build or start a collection. Contact us to arrange a call.",
              },
            ].map((item) => (
              <div key={item.q} className="bg-surface rounded-2xl p-6">
                <h3 className="text-canvas font-semibold mb-2">{item.q}</h3>
                <p className="text-canvas/45 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
