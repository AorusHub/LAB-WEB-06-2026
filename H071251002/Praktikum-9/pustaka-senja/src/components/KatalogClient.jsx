"use client";

import { useState } from "react";
import BukuCard from "@/components/BukuCard";

const kategoriList = ["Semua", "Teknologi", "Fiksi", "Pengembangan Diri","Tersedia"];

export default function KatalogClient({ dataBuku }) {
  const [kategoriTerpilih, setKategoriTerpilih] = useState("Semua");
  const [hanyaTersedia, setHanyaTersedia] = useState (false);

  const bukuDifilter =
  kategoriTerpilih === "Semua"
    ? dataBuku
    : kategoriTerpilih === "Tersedia"
    ? dataBuku.filter((buku) => buku.tersedia === true)
    : dataBuku.filter(
        (buku) => buku.kategori === kategoriTerpilih
      );

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2 tracking-tight text-white">
          Katalog Buku Pustaka Senja
        </h1>
        <p className="text-slate-400 text-base">
          Jelajahi berbagai koleksi buku terbaik kami berdasarkan kategori yang Anda minati.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5 mb-8">
        {kategoriList.map((kategori) => {
          const isActive = kategoriTerpilih === kategori;

          return (
            <button
              key={kategori}
              type="button"
              onClick={() => setKategoriTerpilih(kategori)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {kategori}
            </button>
          );
        })}
      </div>

      {bukuDifilter.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {bukuDifilter.map((buku) => (
            <BukuCard
              key={buku.id}
              id={buku.id}
              judul={buku.judul}
              penulis={buku.penulis}
              kategori={buku.kategori}
              tahun={buku.tahun}
              tersedia={buku.tersedia}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl text-center py-16 px-4">
          <p className="text-slate-400 text-base">
            Tidak ada buku yang ditemukan untuk kategori ini.
          </p>
        </div>
      )}
    </section>
  );
}
