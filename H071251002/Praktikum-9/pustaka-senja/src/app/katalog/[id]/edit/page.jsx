import { notFound } from "next/navigation";
import pool from "@/lib/db";
import { ubahBuku } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditBukuPage({ params }) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const { rows } = await pool.query(
    "SELECT * FROM buku WHERE id = $1",
    [id]
  );

  const buku = rows[0];

  if (!buku) {
    notFound();
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">
        Edit Buku
      </h1>

      <form action={ubahBuku.bind(null, id)} className="space-y-5">
        <div>
          <label>Judul Buku</label>
          <input
            type="text"
            name="judul"
            defaultValue={buku.judul}
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Penulis</label>
          <input
            type="text"
            name="penulis"
            defaultValue={buku.penulis}
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Kategori</label>
          <select
            name="kategori"
            defaultValue={buku.kategori}
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          >
            <option value="Teknologi">Teknologi</option>
            <option value="Fiksi">Fiksi</option>
            <option value="Pengembangan Diri">Pengembangan Diri</option>
          </select>
        </div>

        <div>
          <label>Tahun Terbit</label>
          <input
            type="number"
            name="tahun"
            defaultValue={buku.tahun}
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Status Buku</label>
          <select
            name="tersedia"
            defaultValue={String(buku.tersedia)}
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          >
            <option value="true">Tersedia</option>
            <option value="false">Sedang Dipinjam</option>
          </select>
        </div>

        <div>
          <label>Sinopsis</label>
          <textarea
            name="sinopsis"
            defaultValue={buku.sinopsis}
            required
            rows="5"
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Simpan Perubahan
        </button>
      </form>
    </section>
  );
}