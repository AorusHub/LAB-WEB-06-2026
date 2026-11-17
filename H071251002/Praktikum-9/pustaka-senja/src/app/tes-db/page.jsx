import pool from "@/lib/db";

export default async function TesDbPage() {
  const { rows } = await pool.query("SELECT * FROM buku");

  return (
    <div>
      <h1>Tes Koneksi Database</h1>
      <p>Jumlah buku: {rows.length}</p>
    </div>
  );
}