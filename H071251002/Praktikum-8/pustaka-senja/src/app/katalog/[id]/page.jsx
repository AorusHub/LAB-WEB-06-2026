import Link from "next/link";
import dataBuku from "@/data/dataBuku";

export default async function DetailBukuPage({ params }) {
  const { id } = await params;
  const buku = dataBuku.find((item) => item.id === id);

  if (!buku) {
    return (
      <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-red-400 mb-3">
          Buku dengan ID &quot;{id}&quot; tidak ditemukan!
        </h1>
        <p className="text-slate-400 mb-6 text-sm">
          Buku yang Anda cari mungkin telah dipindahkan atau belum terdaftar di Pustaka Senja.
        </p>
        <Link
          href="/katalog"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-lg transition"
        >
          &larr; Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-xs bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full font-medium">
          {buku.kategori} • ID #{buku.id}
        </span>
        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            buku.tersedia
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
          }`}
        >
          {buku.tersedia ? "Tersedia" : "Sedang Dipinjam"}
        </span>
      </div>

      <h1 className="text-3xl font-bold mb-2 text-white">{buku.judul}</h1>
      <p className="text-slate-400 mb-6 text-sm">
        Ditulis oleh <span className="text-slate-200 font-semibold">{buku.penulis}</span> • Tahun Terbit:{" "}
        <span className="text-slate-200 font-semibold">{buku.tahun}</span>
      </p>

      <div className="border-t border-slate-800 pt-5 mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Sinopsis Buku
        </h2>
        <p className="text-slate-300 leading-relaxed text-base">
          {buku.sinopsis}
        </p>
      </div>

      <Link
        href="/katalog"
        className="inline-block bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm px-4 py-2 rounded-lg transition"
      >
        &larr; Kembali ke Katalog
      </Link>
    </article>
  );
}
