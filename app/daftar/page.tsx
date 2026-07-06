"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";

export default function RegisterPage() {
  const router = useRouter();

  // State input form
  const [nama, setNama] = useState("");
  const [npm, setNpm] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Pesan error validasi
  const [errorMsg, setErrorMsg] = useState("");

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMsg("");

    // Validasi password
    if (password !== confirmPassword) {
      setErrorMsg("Konfirmasi kata sandi tidak cocok!");
      return;
    }

    const dataPendaftar = {
      nama,
      npm,
      email,
      password,
    };

    console.log("Data Pendaftaran Frontend:", dataPendaftar);

    // Nanti diganti oleh backend
    alert("Pendaftaran berhasil!");

    // Arahkan ke login
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between font-sans text-slate-800">

      {/* Navbar */}
      <Navbar />

      {/* Form */}
      <div className="flex-grow flex items-center justify-center p-6 my-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

          {/* Header */}
          <div className="bg-[#1a4175] text-white p-6 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-3 p-2.5">
              <img
                src="/logokampus.png"
                alt="Logo Kampus"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>

            <h2 className="text-xl font-bold tracking-wide">
              Buat Akun Mahasiswa
            </h2>

            <p className="text-xs text-slate-300 mt-1">
              Lengkapi data di bawah ini untuk mendaftar ke sistem
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">

            {/* Nama */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                Nama Lengkap
              </label>

              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* NPM */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                NPM
              </label>

              <input
                type="text"
                value={npm}
                onChange={(e) => setNpm(e.target.value)}
                placeholder="Contoh: 10122001"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* Konfirmasi Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                Konfirmasi Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Masukkan kembali password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* Error */}
            {errorMsg && (
              <p className="text-red-500 text-xs font-bold bg-red-50 p-2.5 rounded-xl border border-red-200">
                ⚠️ {errorMsg}
              </p>
            )}

            {/* Tombol */}
            <button
              type="submit"
              className="w-full bg-[#e88a24] hover:bg-[#d0761c] text-white font-bold py-3 rounded-xl transition mt-2 shadow-md shadow-[#e88a24]/20"
            >
              Buat Akun
            </button>

            <p className="text-center text-xs text-slate-500 mt-1">
              Sudah memiliki akun?{" "}
              <Link
                href="/login"
                className="text-[#e88a24] font-semibold hover:underline"
              >
                Masuk
              </Link>
            </p>

          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a4175] py-4 text-center text-xs text-white/70 border-t border-white/10">
        &copy; 2026 Kelompok Laporan Fasilitas Rusak. All rights reserved.
      </footer>

    </div>
  );
}