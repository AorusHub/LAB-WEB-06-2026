"use server";

import pool from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function tambahBuku(formData) {
  const judul = formData.get("judul");
  const penulis = formData.get("penulis");
  const kategori = formData.get("kategori");
  const tahun = formData.get("tahun");
  const tersedia = formData.get("tersedia");
  const sinopsis = formData.get("sinopsis");

  if (
    !judul?.trim() ||
    !penulis?.trim() ||
    !kategori ||
    !tahun ||
    !tersedia ||
    !sinopsis?.trim()
  ) {
    throw new Error("Semua data buku wajib diisi.");
  }

  const tahunAngka = Number(tahun);

  if (!Number.isInteger(tahunAngka) || tahunAngka <= 0) {
    throw new Error("Tahun terbit harus berupa bilangan bulat positif.");
  }

  if (tersedia !== "true" && tersedia !== "false") {
    throw new Error("Status ketersediaan tidak valid.");
  }

  await pool.query(
    `INSERT INTO buku
      (judul, penulis, kategori, tahun, tersedia, sinopsis)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      judul.trim(),
      penulis.trim(),
      kategori,
      tahunAngka,
      tersedia === "true",
      sinopsis.trim(),
    ]
  );

  revalidatePath("/katalog");
  revalidatePath("/");

  redirect("/katalog");
}

export async function ubahBuku (id, formData){
  const judul = formData.get("judul");
  const penulis = formData.get("penulis");
  const kategori = formData.get("kategori");
  const tahun= formData.get("tahun");
  const tersedia = formData.get("tersedia");
  const sinopsis = formData.get("sinopsis");

   if (
    !judul?.trim() ||
    !penulis?.trim() ||
    !kategori ||
    !tahun ||
    !tersedia ||
    !sinopsis?.trim()
  ) {
    throw new Error("Semua data buku wajib diisi.");
  }

  const tahunAngka = Number(tahun);

  if (!Number.isInteger(tahunAngka) || tahunAngka <= 0) {
    throw new Error("Tahun terbit harus berupa bilangan bulat positif.");
  }

  if (tersedia !== "true" && tersedia !== "false") {
    throw new Error("Status ketersediaan tidak valid.");
  }

  await pool.query(
    `UPDATE buku
    SET judul = $1,
        penulis = $2,
        kategori = $3,
        tahun = $4,
        tersedia = $5,
        sinopsis = $6
    WHERE ID = $7`,
    [judul.trim(),
      penulis.trim(),
      kategori,
      tahunAngka,
      tersedia === "true",
      sinopsis.trim(),
      id,
    ]
  );

  revalidatePath("/katalog");
  revalidatePath(`/katalog/${id}`);
  revalidatePath("/");

  redirect (`/katalog/${id}`);
}

export async function hapusBuku(id) {
  await pool.query(
    "DELETE FROM buku WHERE id = $1",
    [id]
  );

  revalidatePath("/katalog");
  revalidatePath("/");

  redirect("/katalog");
}

