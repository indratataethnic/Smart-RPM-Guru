import React from "react";
import { Layers, Zap, BookOpen, CheckCircle2, ArrowRight, Sparkles, GraduationCap, FileText, Calendar, ShieldCheck, Cpu } from "lucide-react";
import { SchoolIdentity } from "../types";

interface HomeLandingScreenProps {
  identity: SchoolIdentity;
  onSelectMenu1: () => void;
  onSelectMenu2: () => void;
}

export const HomeLandingScreen: React.FC<HomeLandingScreenProps> = ({
  identity,
  onSelectMenu1,
  onSelectMenu2,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10 animate-in fade-in duration-300">
      {/* Hero Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-xs">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Rencana Pembelajaran Mendalam (RPM) Kurikulum Merdeka 2026</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Pilih Alur Perencanaan Pembelajaran Anda
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          Selamat datang, <strong>{identity.namaGuru}</strong> ({identity.namaSekolah}). Silakan pilih metode yang paling sesuai dengan kebutuhan penyusunan modul & dokumen kurikulum Anda hari ini:
        </p>
      </div>

      {/* 2 Main Menu Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CARD 1: MENU 1 - ANALISIS CP LENGKAP */}
        <div
          onClick={onSelectMenu1}
          className="group relative bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
        >
          {/* Top Decorative Blur */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-emerald-200 transition-colors pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Header Badge & Icon */}
            <div className="flex items-start justify-between gap-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-800 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Layers className="w-7 h-7 text-emerald-200" />
              </div>

              <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-extrabold px-3 py-1 rounded-full flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>MENU 1: REKOMENDASI UTAMA</span>
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                1. Analisis CP Lengkap (Mulai dari Awal)
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Pilih Capaian Pembelajaran (CP) resmi Kemendikbudristek berdasarkan Mata Pelajaran dan Fase. AI akan menganalisis CP secara otomatis untuk <strong>1 Tahun Pelajaran Utuh (Semester 1 & Semester 2)</strong>.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Fasilitas Alur Otomatis:
              </span>
              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Auto-Grouping Bab & Minimal 4 TP per BAB (Semester 1 & 2)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Alur Tujuan Pembelajaran (ATP) Drag & Drop</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Prota, Promes, & KKTP (Rubrik & Deskripsi)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Modul RPM Berkesadaran & Jurnal Harian Guru</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-8 relative z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectMenu1();
              }}
              className="w-full py-3.5 px-5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md group-hover:shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <span>Mulai Analisis CP Otomatis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* CARD 2: MENU 2 - JALUR PINTAS TP MANDIRI */}
        <div
          onClick={onSelectMenu2}
          className="group relative bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 hover:border-amber-500 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
        >
          {/* Top Decorative Blur */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-200 transition-colors pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Header Badge & Icon */}
            <div className="flex items-start justify-between gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Zap className="w-7 h-7 fill-current text-slate-950" />
              </div>

              <span className="bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-extrabold px-3 py-1 rounded-full flex items-center space-x-1">
                <Cpu className="w-3.5 h-3.5 text-amber-700" />
                <span>MENU 2: JALUR PINTAS TP MANDIRI</span>
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                2. Jalur Pintas (Sudah Punya TP Mandiri)
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Untuk Guru yang sudah memiliki dokumen TP sendiri dari KSP Sekolah. Cukup masukkan Mapel, Kelas, Karakteristik Murid, dan TP Mandiri Anda untuk langsung menyusun Modul RPM.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Fasilitas Jalur Pintas:
              </span>
              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Input TP Mandiri KSP Sekolah (Ketik / Salin-Tempel Sekaligus)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Pengelompokan Semester Target (Ganjil & Genap)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Penyesuaian Karakteristik & Kesiapan Belajar Murid</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Langsung Generate Modul Rencana Pembelajaran Mendalam (RPM)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-8 relative z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectMenu2();
              }}
              className="w-full py-3.5 px-5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-md shadow-orange-500/20 group-hover:shadow-lg transition-all flex items-center justify-center space-x-2 border border-amber-400/50"
            >
              <span>Masuk Jalur Pintas TP Mandiri</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Information Footer Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold">
            💡
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-slate-800">
              Dapat Berganti Menu Kapan Saja
            </h4>
            <p className="text-[11px] text-slate-500">
              Ibu/Bapak Guru dapat berpindah antara Menu 1 dan Menu 2 kapan saja melalui Bar Navigasi bagian atas.
            </p>
          </div>
        </div>

        <div className="text-[11px] font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shrink-0">
          Tahun Ajaran: {identity.tahunPelajaran} • {identity.semester}
        </div>
      </div>
    </div>
  );
};
