import Link from "next/link";
import { notFound } from "next/navigation";
import pool from "@/lib/db";
import TombolHapus from "@/components/TombolHapus";

export const dynamic = "force-dynamic";

export default async function DetailBukuPage({ params }) {
  // Mengambil ID dari URL
  const { id } = await params;

  // Memastikan ID berupa angka
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  // Mengambil satu buku berdasarkan ID
  const { rows } = await pool.query(
    "SELECT * FROM buku WHERE id = $1",
    [id]
  );

  // Mengambil data buku pertama dari hasil query
  const buku = rows[0];

  // Jika buku tidak ditemukan
  if (!buku) {
    notFound();
  }

  return (
    <section className="max-w-3xl mx-auto">
      <Link
        href="/katalog"
        className="text-blue-400 hover:text-blue-300 mb-6 inline-block transition-colors"
      >
        ← Kembali ke Katalog
      </Link>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <span className="text-blue-400 text-sm font-medium">
          {buku.kategori}
        </span>

        <h1 className="text-3xl font-bold text-white mt-3 mb-4">
          {buku.judul}
        </h1>

        <div className="space-y-3 text-slate-300">
          <p>Penulis: {buku.penulis}</p>
          <p>Tahun Terbit: {buku.tahun}</p>
          <p>
            Status:{" "}
            {buku.tersedia ? "Tersedia" : "Sedang Dipinjam"}
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex flex-wrap items-center gap-3 mt-7">

          <Link
            href={`/katalog/${id}/edit`}
            className="inline-flex items-center justify-center min-w-36 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-200"
          >
            Edit Buku
          </Link>

          <TombolHapus id={id} />

        </div>

        {/* Bagian Sinopsis */}
        <div className="border-t border-slate-700 mt-8 pt-6">
          <h2 className="text-xl font-semibold text-white mb-3">
            Sinopsis
          </h2>

          <p className="text-slate-300 leading-relaxed">
            {buku.sinopsis}
          </p>
        </div>

      </div>
    </section>
  );
}
