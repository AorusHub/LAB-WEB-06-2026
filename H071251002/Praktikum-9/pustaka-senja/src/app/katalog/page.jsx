import pool from "@/lib/db";
import Link from "next/link";
import KatalogClient from "@/components/KatalogClient";

export const dynamic = "force-dynamic";

export default async function KatalogPage() {
  const { rows } = await pool.query(
    "SELECT * FROM buku ORDER BY id ASC"
  );

  const totalBuku = rows.length;
  const bukuTersedia = rows.filter (
    (buku) => buku.tersedia
  ).length;

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <Link
          href="/katalog/tambah"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
        >
          + Tambah Buku
        </Link>
      </div>

      <div className="mb-6 rounded-xl bg-slate-800 p-5">
        <p className="text-sm text-slate-400">Buku Tersedia</p>
        <p className="text-2xl font-bold text-white">{bukuTersedia} dari {totalBuku} buku</p>
      </div>

      <KatalogClient dataBuku={rows} />
    </div>
  );
}