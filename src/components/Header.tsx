import React from "react";
import { SchoolIdentity } from "../types";
import { BookOpen, Calendar, Settings, Zap, CheckCircle2, FileText, Layers, FileSpreadsheet, BookmarkCheck, Newspaper, Home } from "lucide-react";

interface HeaderProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
  activeMenu: "home" | "cp_analysis" | "quick_tp";
  setActiveMenu: (menu: "home" | "cp_analysis" | "quick_tp") => void;
  identity: SchoolIdentity;
  onOpenIdentityModal: () => void;
  onQuickJumpRPM: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeStep,
  setActiveStep,
  activeMenu,
  setActiveMenu,
  identity,
  onOpenIdentityModal,
  onQuickJumpRPM,
}) => {
  const steps = [
    { id: 1, title: "1. Analisis CP ➔ TP", icon: Layers, desc: "CP & Auto AI TP" },
    { id: 2, title: "2. Alur Tujuan (ATP)", icon: FileText, desc: "Drag n Drop & Table" },
    { id: 3, title: "3. Prota & Promes", icon: FileSpreadsheet, desc: "Hari Efektif Kalender" },
    { id: 4, title: "4. KKTP", icon: BookmarkCheck, desc: "Kriteria & Rubrik" },
    { id: 5, title: "5. Modul RPM", icon: BookOpen, desc: "Belajar Mendalam" },
    { id: 6, title: "6. Jurnal Harian", icon: Newspaper, desc: "Presensi & AI Helper" },
  ];

  return (
    <header className="bg-emerald-900 text-white shadow-sm border-b border-emerald-800 sticky top-0 z-30">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <div
          onClick={() => setActiveMenu("home")}
          className="flex items-center space-x-3 cursor-pointer group"
          title="Kembali ke Beranda Pilihan Menu"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-800 group-hover:bg-emerald-700 flex items-center justify-center border border-emerald-700 transition-colors">
            <BookOpen className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-200 transition-colors">
                Smart RPM
              </h1>
              <span className="bg-emerald-800 text-emerald-200 text-[11px] font-medium px-2 py-0.5 rounded border border-emerald-700">
                Kurikulum Merdeka 2026
              </span>
            </div>
            <p className="text-xs text-emerald-200/80 hidden sm:block">
              Rencana Pembelajaran Mendalam & Pengelolaan Kurikulum Guru
            </p>
          </div>
        </div>

        {/* Top Header Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Badge Tahun Pelajaran */}
          <button
            onClick={onOpenIdentityModal}
            className="flex items-center space-x-1.5 bg-emerald-800/90 hover:bg-emerald-800 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs font-medium transition-all"
            title="Ubah Tahun Pelajaran dan Identitas"
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-300" />
            <span>Thn Ajaran: <strong className="text-white">{identity.tahunPelajaran}</strong> ({identity.semester})</span>
          </button>

          {/* School Identity Modal Button */}
          <button
            onClick={onOpenIdentityModal}
            className="flex items-center space-x-1.5 bg-emerald-800/90 hover:bg-emerald-800 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs font-medium transition-all"
          >
            <Settings className="w-3.5 h-3.5 text-emerald-300" />
            <span className="hidden md:inline">Identitas Sekolah & Guru</span>
          </button>
        </div>
      </div>

      {/* Menu Switcher Bar (Menu 1 vs Menu 2) */}
      <div className="bg-emerald-950/90 border-t border-emerald-800/80 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-emerald-300/80 font-semibold">
            <span>Pilih Menu Alur Pembelajaran:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Home Switcher */}
            <button
              onClick={() => setActiveMenu("home")}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeMenu === "home"
                  ? "bg-white text-emerald-950 border-white shadow-md"
                  : "bg-emerald-900/60 text-emerald-200 hover:bg-emerald-900 border-emerald-700/80"
              }`}
              title="Beranda Pilihan Menu"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Beranda</span>
            </button>

            {/* Menu 1 Switcher */}
            <button
              onClick={() => {
                setActiveMenu("cp_analysis");
                if (activeStep === 0) setActiveStep(1);
              }}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeMenu === "cp_analysis"
                  ? "bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-900/40 ring-2 ring-emerald-400/30"
                  : "bg-emerald-900/60 text-emerald-200 hover:bg-emerald-900 border-emerald-700/80"
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-200" />
              <span>MENU 1: Analisis CP Lengkap</span>
            </button>

            {/* Menu 2 Switcher */}
            <button
              onClick={() => {
                setActiveMenu("quick_tp");
              }}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeMenu === "quick_tp"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-300 shadow-md shadow-orange-950/40 ring-2 ring-amber-400/40"
                  : "bg-amber-950/80 text-amber-200 hover:bg-amber-900 border-amber-800/80"
              }`}
            >
              <Zap className="w-4 h-4 fill-current text-amber-300" />
              <span>MENU 2: Jalur Pintas TP Mandiri</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stepped Navigation (Visible in Menu 1 or after generating in Menu 2) */}
      {activeMenu === "cp_analysis" && (
        <div className="bg-emerald-950 border-t border-emerald-800/60 px-4 sm:px-6 overflow-x-auto scrollbar-none">
          <div className="max-w-7xl mx-auto flex items-center space-x-1 py-1.5 min-w-max">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-white text-emerald-950 shadow-sm font-bold"
                      : "text-emerald-100/80 hover:text-white hover:bg-emerald-900/60"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-800" : "text-emerald-300"}`} />
                  <div className="text-left">
                    <div className="leading-tight">{step.title}</div>
                    <div className={`text-[10px] ${isActive ? "text-emerald-800" : "text-emerald-300/70"}`}>
                      {step.desc}
                    </div>
                  </div>
                  {isActive && <CheckCircle2 className="w-3.5 h-3.5 ml-1 text-emerald-700" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
