import { tambahBuku } from "../actions";

export default function TambahBukuPage() {
  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">
        Tambah Buku
      </h1>

      <form action={tambahBuku} className="space-y-5">

        <div>
          <label>Judul Buku</label>
          <input
            type="text"
            name="judul"
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Penulis</label>
          <input
            type="text"
            name="penulis"
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Kategori</label>
          <select
            name="kategori"
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          >
            <option value="">Pilih Kategori</option>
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
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <div>
          <label>Status Buku</label>
          <select
            name="tersedia"
            required
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          >
            <option value="">Pilih Status</option>
            <option value="true">Tersedia</option>
            <option value="false">Sedang Dipinjam</option>
          </select>
        </div>

        <div>
          <label>Sinopsis</label>
          <textarea
            name="sinopsis"
            required
            rows="5"
            className="w-full p-3 rounded-lg bg-slate-900 text-white"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Simpan Buku
        </button>

      </form>
    </section>
  );
}