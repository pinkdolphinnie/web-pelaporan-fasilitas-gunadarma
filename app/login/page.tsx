"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";

export default function LoginPage() {
  const router = useRouter();

  // Role Login
  const [role, setRole] = useState<"mahasiswa" | "admin">("mahasiswa");

  // Input State
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  // Handle Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dataLogin = {
      role,
      identifier,
      password,
    };

    console.log("Data Login Frontend:", dataLogin);

    // Simulasi login (nantinya diganti backend)
    alert("Simulasi Login Berhasil!");

    localStorage.setItem(
      "loginUser",
      JSON.stringify({
        fullName: identifier,
        userRole: role === "mahasiswa" ? "Mahasiswa" : "Admin",
      })
    );

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between font-sans text-slate-800">

      {/* Navbar */}
      <Navbar />

      {/* Login Form */}
      <div className="flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

          {/* Header */}
          <div className="bg-[#1a4175] text-white p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4 p-3">
              <img
                src="/logokampus.png"
                alt="Logo Campus"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>

            <h2 className="text-2xl font-bold tracking-wide">
              Login {role === "mahasiswa" ? "Mahasiswa" : "Admin / Staff"}
            </h2>

            <p className="text-xs text-slate-300 mt-1">
              Portal Laporan Fasilitas
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-5">

            {/* Role */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                Masuk Sebagai
              </label>

              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setRole("mahasiswa")}
                  className={`py-2 text-sm font-bold rounded-lg transition ${
                    role === "mahasiswa"
                      ? "bg-[#e88a24] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Mahasiswa
                </button>

                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`py-2 text-sm font-bold rounded-lg transition ${
                    role === "admin"
                      ? "bg-[#1a4175] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">
                {role === "mahasiswa"
                  ? "Username / NPM"
                  : "Username / ID Admin"}
              </label>

              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  role === "mahasiswa"
                    ? "Masukkan username atau NPM"
                    : "Masukkan username atau ID Admin"
                }
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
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
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1a4175] focus:bg-white transition text-sm"
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#e88a24] hover:bg-[#d0761c] text-white font-bold py-3.5 rounded-xl transition mt-2 shadow-md shadow-[#e88a24]/20"
            >
              Masuk
            </button>

            <p className="text-center text-xs text-slate-500 mt-2">
              Belum punya akun?{" "}
              <Link
                href="/daftar"
                className="text-[#e88a24] font-semibold hover:underline"
              >
                Aktivasi Akun
              </Link>
            </p>

          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a4175] py-4 text-center text-xs text-white/70 border-t border-white/10">
        &copy; 2026 Tim Pengaduan Mahasiswa Gunadarma. All rights reserved.
      </footer>

    </div>
  );
}