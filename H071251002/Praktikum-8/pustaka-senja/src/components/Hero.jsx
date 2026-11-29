import Link from "next/link";

export default function Hero({ nama = "Pustaka Senja", deskripsi, lokasi }) {
  return (
    <section className="py-12 text-center bg-slate-900 rounded-2xl border border-slate-800 px-6 shadow-lg mb-8">
      <span className="inline-block bg-blue-500/10 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
        Ruang Baca &amp; Perpustakaan Komunitas
      </span>
      <h1 className="text-4xl font-bold mb-3">
        Selamat Datang di <span className="text-blue-400">{nama}</span>
      </h1>
      <p className="text-slate-300 max-w-xl mx-auto mb-2 text-base leading-relaxed">
        {deskripsi}
      </p>
      {lokasi && (
        <p className="text-sm text-slate-400 mb-6 font-medium">
          📍 {lokasi}
        </p>
      )}
      <div className="flex justify-center gap-4 flex-wrap">
        <Link
          href="/katalog"
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-lg transition"
        >
          Lihat Katalog Buku
        </Link>
        <Link
          href="/usulan"
          className="border border-slate-700 hover:bg-slate-800 text-slate-200 font-medium px-5 py-2.5 rounded-lg transition"
        >
          Usulkan Buku Baru
        </Link>
      </div>
    </section>
  );
}
