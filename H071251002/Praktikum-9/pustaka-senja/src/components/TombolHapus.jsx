
"use client";

import { useState } from "react";
import { hapusBuku } from "@/app/katalog/actions";

export default function TombolHapus({ id }) {
  const [konfirmasi, setKonfirmasi] = useState(false);

  return (
    <>
      {/* Tombol Hapus Buku */}
      <button
        type="button"
        onClick={() => setKonfirmasi(true)}
        className="inline-flex items-center justify-center min-w-36 px-6 py-3 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 font-semibold hover:bg-rose-900/60 hover:border-rose-700 hover:text-rose-200 transition-all duration-200"
      >
        Hapus Buku
      </button>

      {/* Popup Konfirmasi */}
      {konfirmasi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-7 shadow-2xl">

            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-rose-950 border border-rose-800 mb-5">
              <span className="text-2xl text-rose-400">!</span>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">
              Hapus Buku?
            </h2>

            <p className="text-slate-400 leading-relaxed mb-7">
              Apakah kamu yakin ingin menghapus buku ini?
              Data buku yang dihapus tidak dapat dikembalikan.
            </p>

            <div className="flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setKonfirmasi(false)}
                className="px-5 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-semibold hover:bg-slate-700 transition-colors"
              >
                Batal
              </button>

              <form action={hapusBuku.bind(null, id)}>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-500 transition-colors"
                >
                  Ya, Hapus
                </button>
              </form>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
