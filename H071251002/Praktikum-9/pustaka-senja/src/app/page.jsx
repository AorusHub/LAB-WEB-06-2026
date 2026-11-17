import pool from "@/lib/db"
import Hero from "@/components/Hero"

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { rows } = await pool.query(
    `SELECT
      COUNT (*) AS total_buku,
      COUNT (*) FILTER (WHERE tersedia = TRUE) AS buku_tersedia,
      COUNT (*) FILTER (WHERE tersedia = FALSE) AS buku_dipinjam
      FROM buku` 
  );

  const statistik = rows[0];

  const totalBuku = statistik.total_buku;
  const bukuTersedia = statistik.buku_tersedia;
  const bukuDipinjam = statistik.buku_dipinjam;

  return (
    <div>
      <Hero
        nama="Pustaka Senja"
        deskripsi="Ruang baca dan perpustakaan komunitas di dekat kampus untuk membaca, berdiskusi, dan berbagi pengetahuan."
        lokasi="Jl. Statistik • Buka Setiap Hari (09.00 - 21.00 WIB)"
      />

      <section>
        <h2 className="text-xl font-bold mb-4 text-slate-200">
          Ringkasan Statistik Koleksi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center shadow-sm">
            <p className="text-sm text-slate-400 mb-1">Total Koleksi Buku</p>
            <p className="text-3xl font-extrabold text-blue-400">{totalBuku}</p>
            <p className="text-xs text-slate-500 mt-1">Judul Buku Terdaftar</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center shadow-sm">
            <p className="text-sm text-slate-400 mb-1">Buku Tersedia</p>
            <p className="text-3xl font-extrabold text-emerald-400">{bukuTersedia}</p>
            <p className="text-xs text-slate-500 mt-1">Siap untuk dipinjam</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center shadow-sm">
            <p className="text-sm text-slate-400 mb-1">Buku Dipinjam</p>
            <p className="text-3xl font-extrabold text-rose-400">{bukuDipinjam}</p>
            <p className="text-xs text-slate-500 mt-1">Sedang dibaca peminjam</p>
          </div>
        </div>
      </section>
    </div>
  );
}
