"use client";

import { useState } from "react";

export default function UsulanPage() {
  const [nama, setNama] = useState("");
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("Teknologi");
  const [alasan, setAlasan] = useState("");

  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");
  const [daftarUsulan, setDaftarUsulan] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    // Validasi form: pastikan tidak ada field yang kosong setelah di-trim()
    if (!nama.trim() || !judul.trim() || !kategori.trim() || !alasan.trim()) {
      setPesanError("Semua kolom formulir wajib diisi!");
      setPesanSukses("");
      return;
    }

    // Jika validasi lolos
    const usulanBaru = {
      id: Date.now().toString(),
      nama: nama.trim(),
      judul: judul.trim(),
      kategori: kategori.trim(),
      alasan: alasan.trim(),
      waktu: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setDaftarUsulan([usulanBaru, ...daftarUsulan]);
    setPesanSukses("Terima kasih! Usulan buku Anda berhasil dikirim ke pengelola Pustaka Senja.");
    setPesanError("");

    // Kosongkan kembali form input
    setNama("");
    setJudul("");
    setKategori("Teknologi");
    setAlasan("");
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Formulir Usulan Buku */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-2 text-white">Usulkan Judul Buku Baru</h1>
        <p className="text-slate-400 text-sm mb-6">
          Punya rekomendasi buku yang ingin dibaca di Pustaka Senja? Sampaikan usulanmu melalui formulir di bawah ini!
        </p>

        {/* Pesan Peringatan Error */}
        {pesanError && (
          <div className="mb-5 p-3.5 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm rounded-lg flex items-center gap-2">
            <span>⚠️</span>
            <span>{pesanError}</span>
          </div>
        )}

        {/* Pesan Konfirmasi Sukses */}
        {pesanSukses && (
          <div className="mb-5 p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-lg flex items-center gap-2">
            <span>✅</span>
            <span>{pesanSukses}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1 font-medium">
              Nama Pengusul
            </label>
            <input
              type="text"
              placeholder="Contoh: Budi Santoso"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1 font-medium">
              Judul Buku yang Diusulkan
            </label>
            <input
              type="text"
              placeholder="Contoh: The Pragmatic Programmer"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1 font-medium">
              Kategori Buku
            </label>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition"
            >
              <option value="Teknologi">Teknologi</option>
              <option value="Fiksi">Fiksi</option>
              <option value="Pengembangan Diri">Pengembangan Diri</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1 font-medium">
              Alasan Usulan
            </label>
            <textarea
              rows={4}
              placeholder="Ceritakan mengapa buku ini penting atau menarik untuk dihadirkan..."
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-lg transition"
          >
            Kirim Usulan Buku
          </button>
        </form>
      </section>

      {/* Daftar Usulan Buku Sesi Ini */}
      {daftarUsulan.length > 0 && (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-white flex items-center justify-between">
            <span>Daftar Usulan Baru (Sesi Ini)</span>
            <span className="text-xs bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full font-normal">
              {daftarUsulan.length} Usulan
            </span>
          </h2>
          <div className="space-y-3">
            {daftarUsulan.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-medium">
                    {item.kategori}
                  </span>
                  <span className="text-xs text-slate-500">Pukul {item.waktu}</span>
                </div>
                <h3 className="font-semibold text-white text-base mb-1">
                  {item.judul}
                </h3>
                <p className="text-sm text-slate-300 mb-2">
                  Diusulkan oleh: <span className="font-medium text-slate-200">{item.nama}</span>
                </p>
                <p className="text-xs text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80 italic">
                  &ldquo;{item.alasan}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
