# Pustaka Senja

Aplikasi multi-halaman ruang baca komunitas, dibuat dengan **Next.js (App Router)** dan **Tailwind CSS** untuk Tugas Praktikum 8.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Halaman

| URL | Berkas | Keterangan |
| --- | --- | --- |
| `/` | `src/app/page.jsx` | Beranda: Hero + statistik koleksi (Server Component) |
| `/katalog` | `src/app/katalog/page.jsx` | Katalog dengan filter kategori dan tombol favorit |
| `/katalog/[id]` | `src/app/katalog/[id]/page.jsx` | Detail buku dinamis (Server Component) |
| `/usulan` | `src/app/usulan/page.jsx` | Form usulan buku (controlled component) |

## Struktur

- `src/data/dataBuku.js` : satu sumber data 9 buku
- `src/components/` : Navbar, Hero, BukuCard, Footer
- `src/app/layout.jsx` : Root Layout (Navbar + children + Footer)

## Client vs Server Component

`"use client"` hanya dipakai di `Navbar.jsx` (usePathname), `BukuCard.jsx` (useState favorit), `katalog/page.jsx` (useState filter), dan `usulan/page.jsx` (useState form). Sisanya Server Component.
