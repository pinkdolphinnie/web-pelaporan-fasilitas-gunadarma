"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";
import LaporanCard from "../components/LaporanCard";

export default function LaporPage() {
  const router = useRouter();

  // konten laporan
  const [lokasi, setLokasi] = useState("");
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [gambar, setGambar] = useState<File | null>(null);
  const [laporan, setLaporan] = useState<any>(null);

  // FUNGSI KIRIM KE DATABASE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("lokasi", lokasi);
      formData.append("judul", judul);
      formData.append("deskripsi", deskripsi);

      if (gambar) {
        formData.append("gambar", gambar);
      }

      // Simulasi data dari backend
      const dataLaporan = {
        kode: "LPR-00001",
        nama: "Nama Mahasiswa",
        lokasi,
        judul,
        deskripsi,
        gambar: gambar ? URL.createObjectURL(gambar) : null,
      };

      setLaporan(dataLaporan);

      console.log(dataLaporan);

    } catch (error) {
      console.error("Gagal mengirim laporan:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between font-sans text-slate-800">

      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 my-6">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

          <div className="bg-[#1a4175] text-white p-6 flex flex-col items-center text-center">
            <h2 className="text-xl font-bold tracking-wide">Form Jendela Pengaduan</h2>
            <p className="text-xs text-slate-300 mt-1">Laporkan kerusakan fasilitas kampus demi kenyamanan bersama</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">

            {/* DETAIL LAPORAN */}
            <div className="flex flex-col gap-4">

              <h3 className="text-sm font-bold text-[#1a4175] border-b border-slate-200 pb-2">
                Detail Laporan
              </h3>

              {/* Lokasi */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">
                  Lokasi
                </label>

                <input
                  type="text"
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Contoh: Kampus E Ruang E523"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1a4175]"
                  required
                />
              </div>

              {/* Judul */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">
                  Judul Laporan
                </label>

                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Contoh: LCD Ruang E523 Mati"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1a4175]"
                  required
                />
              </div>

              {/* Deskripsi */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">
                  Deskripsi Kerusakan
                </label>

                <textarea
                  rows={5}
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Jelaskan kerusakan fasilitas secara lengkap..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl resize-none text-sm focus:outline-none focus:border-[#1a4175]"
                  required
                />
              </div>

              {/* Upload Gambar */}
              <div className="flex flex-col gap-2">

                <label className="text-sm font-semibold text-slate-700">
                  Upload Bukti Gambar
                </label>

                <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition">

                  <div className="flex flex-col items-center gap-2">

                    <p className="text-sm font-medium text-slate-600">
                      {gambar ? gambar.name : "Klik untuk memilih gambar"}
                    </p>

                    <p className="text-xs text-slate-400">
                      PNG, JPG, JPEG
                    </p>

                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files) {
                        setGambar(e.target.files[0]);
                      }
                    }}
                  />

                </label>

              </div>

              <button
                type="submit"
                className="w-full bg-[#e88a24] hover:bg-[#d0761c] text-white font-bold py-3 rounded-xl transition mt-3"
              >
                Kirim Laporan
              </button>

            </div>
            {laporan && (
              <div className="mt-6">
                <LaporanCard
                  kode={laporan.kode}
                  nama={laporan.nama}
                  judul={laporan.judul}
                  lokasi={laporan.lokasi}
                  deskripsi={laporan.deskripsi}
                  gambar={laporan.gambar}
                />
              </div>
            )}

          </form>

        </div>
      </div>

      <footer className="bg-[#1a4175] py-4 text-center text-xs text-white/70 border-t border-white/10">
        &copy; 2026 Kelompok Laporan Fasilitas Rusak. All rights reserved.
      </footer>
    </div>
  );
}