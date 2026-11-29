# Tugas Praktikum 8 — Ruang Baca Pustaka Senja

Aplikasi multi-halaman berbasis **Next.js (App Router)** dan **Tailwind CSS** untuk ruang baca & perpustakaan komunitas **Pustaka Senja**.

---

## 🚀 Fitur yang Diimplementasikan

1. **F1. Root Layout & Navigasi Bersama (`src/app/layout.jsx`, `Navbar.jsx`, `Footer.jsx`)**
   - Persistent layout dengan `Navbar` di atas dan `Footer` di bawah mengapit `{children}` tanpa reload browser.
   - Navigasi internal menggunakan `<Link>` dari `next/link`.
   - Deteksi menu aktif secara otomatis menggunakan `usePathname()`, termasuk saat membuka halaman detail dinamis (`/katalog/[id]`).

2. **F2. Halaman Beranda (`src/app/page.jsx`)**
   - Komponen `Hero` menerima props nama ruang baca, deskripsi singkat, dan lokasi/jam buka.
   - Statistik dinamis yang dihitung dari `dataBuku`:
     - Total Koleksi Buku (9 buku)
     - Buku Tersedia
     - Buku Sedang Dipinjam
   - Tombol navigasi cepat ke `/katalog` dan `/usulan`.

3. **F3. Halaman Katalog Buku (`src/app/katalog/page.jsx`)**
   - Menampilkan daftar buku menggunakan komponen `BukuCard`.
   - Filter kategori interaktif (`Semua`, `Teknologi`, `Fiksi`, `Pengembangan Diri`) menggunakan `useState`.
   - Setiap kartu buku memiliki badge ketersediaan (*Tersedia* / *Sedang Dipinjam*), tombol *Favorit/Simpan* mandiri dengan `useState`, serta link ke halaman detail.

4. **F4. Halaman Detail Buku Dinamis (`src/app/katalog/[id]/page.jsx`)**
   - Dynamic route menggunakan parameter `[id]` dengan `const { id } = await params;` (Server Component).
   - Menampilkan informasi lengkap dan sinopsis buku.
   - Penanganan kondisi jika ID tidak ditemukan dengan pesan informatif dan tombol kembali ke katalog.

5. **F5. Halaman Usulan Buku (`src/app/usulan/page.jsx`)**
   - Formulir interaktif (Controlled Component) dengan validasi input (tidak boleh kosong setelah di-`trim()`).
   - Tampilan pesan error validasi dan pesan sukses setelah dikirim.
   - Daftar riwayat usulan baru yang langsung muncul di bawah formulir selama sesi berlangsung.

---

## 📂 Struktur Berkas

```
pustaka-senja/
├── public/
├── package.json
├── next.config.mjs
├── README.md
└── src/
    ├── data/
    │   └── dataBuku.js       # Satu sumber data (9 objek buku)
    ├── components/
    │   ├── Navbar.jsx         # Navigasi (<Link> & usePathname - "use client")
    │   ├── Hero.jsx           # Banner halaman beranda (Server Component)
    │   ├── BukuCard.jsx       # Kartu buku + tombol favorit ("use client")
    │   └── Footer.jsx         # Footer bersama (Server Component)
    └── app/
        ├── globals.css        # Konfigurasi Tailwind CSS
        ├── layout.jsx         # Root Layout (Navbar + {children} + Footer)
        ├── page.jsx           # Route "/" (Beranda + statistik koleksi)
        ├── katalog/
        │   ├── page.jsx       # Route "/katalog" (Filter kategori + daftar buku)
        │   └── [id]/
        │       └── page.jsx   # Route "/katalog/[id]" (Detail buku dinamis)
        └── usulan/
            └── page.jsx       # Route "/usulan" (Form usulan buku)
```

---

## 🛠️ Menjalankan Proyek

Masuk ke folder `pustaka-senja`:
```bash
cd pustaka-senja
npm run dev
```

Buka browser dan akses:
```
http://localhost:3000
```
