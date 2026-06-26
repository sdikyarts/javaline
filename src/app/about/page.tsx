import Link from "next/link";

export default function About() {
  return (
    <div>
      <div className="bg-ink text-linen py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-rust text-xs font-bold tracking-[0.2em] uppercase mb-4">Tentang Kami</p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Seni Untuk Semua
          </h1>
          <p className="text-linen/55 text-lg leading-relaxed">
            Kami percaya bahwa karya seni orisinal seharusnya bisa dinikmati dan dimiliki oleh siapa saja — bukan hanya museum atau kalangan tertentu.
          </p>
        </div>
      </div>

      <section className="bg-linen py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-3">
            {[
              "linear-gradient(135deg, #0a0520, #5e2d96, #d2b4de)",
              "linear-gradient(135deg, #3d0014, #c0392b, #f9e4b7)",
              "linear-gradient(135deg, #050f1c, #2e7d32, #a5d6a7)",
              "linear-gradient(135deg, #1a0a00, #d4841a, #f9e4b7)",
            ].map((g, i) => (
              <div key={i} className="rounded-xl" style={{ background: g, aspectRatio: "1" }} />
            ))}
          </div>
          <div>
            <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase mb-4">Misi Kami</p>
            <h2 className="text-3xl font-bold text-ink mb-5 leading-snug">
              Menghubungkan Seniman dengan Kolektor yang Peduli
            </h2>
            <p className="text-muted leading-relaxed mb-5">
              Javaline hadir untuk menjembatani seniman Indonesia dengan kolektor di seluruh dunia. Setiap karya dikurasi langsung oleh tim kami sebelum ditampilkan.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Seniman mendapatkan 80% dari setiap penjualan. Kami percaya penghargaan yang layak menghasilkan karya yang luar biasa.
            </p>
            <Link href="/contact" className="inline-block bg-ink text-linen font-semibold px-7 py-3.5 rounded-full hover:bg-rust transition-colors">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "◎", title: "Keaslian Terjamin", desc: "Setiap karya diverifikasi langsung oleh kurator kami sebelum ditampilkan." },
              { icon: "◈", title: "Seniman Diutamakan", desc: "Seniman mendapat 80% dari setiap penjualan — penghargaan yang setara dengan karya mereka." },
              { icon: "◉", title: "Pengiriman Aman", desc: "Penanganan khusus karya seni dengan pengemasan arsival ke seluruh Indonesia." },
            ].map((v) => (
              <div key={v.title} className="bg-linen rounded-2xl p-7">
                <div className="text-rust text-3xl mb-4">{v.icon}</div>
                <h3 className="text-ink font-bold text-base mb-2">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
