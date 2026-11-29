
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Bricolage_Grotesque } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata = {
  title: "Pustaka Senja | Ruang Baca Komunitas",
  description: "Website resmi Pustaka Senja - Ruang baca dan perpustakaan komunitas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`min-h-screen flex flex-col bg-slate-950 text-white antialiased ${bricolage.className}`}
      >
        <Navbar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
