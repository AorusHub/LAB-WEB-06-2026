"use client";

import { useState } from "react";
import Link from "next/link";

export default function BukuCard({ id, judul, penulis, kategori, tahun, tersedia }) {
  const [favorit, setFavorit] = useState(false);

  return (
    <article className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md flex flex-col justify-between hover:border-slate-700 transition">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs bg-blue-500/10 text-blue-400 font-medium px-2.5 py-1 rounded-full">
            {kategori}
          </span>
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-medium ${
              tersedia
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
            }`}
          >
            {tersedia ? "Tersedia" : "Sedang Dipinjam"}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{judul}</h3>
        <p className="text-sm text-slate-300 mb-1">Penulis: {penulis}</p>
        <p className="text-xs text-slate-400 mb-4">Tahun: {tahun}</p>
      </div>

      <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setFavorit(!favorit)}
          className={`text-sm px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 ${
            favorit
              ? "bg-rose-500/20 border-rose-500/40 text-rose-300"
              : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300"
          }`}
        >
          <span>{favorit ? "⭐" : "🔖"}</span>
          <span>{favorit ? "Favorit" : "Simpan"}</span>
        </button>

        <Link
          href={`/katalog/${id}`}
          className="text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline transition"
        >
          Lihat Detail &rarr;
        </Link>
      </div>
    </article>
  );
}
