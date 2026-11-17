import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <div className="text-7xl mb-6">📚</div>

      <h1 className="text-5xl font-extrabold text-blue-400 mb-3">
        404
      </h1>

      <h2 className="text-2xl font-bold text-white mb-3">
        Halaman Tidak Ditemukan
      </h2>

      <p className="text-slate-400 max-w-md mb-8">
        Maaf, halaman yang kamu cari tidak tersedia
        atau mungkin sudah dipindahkan.
      </p>

      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-medium transition"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}