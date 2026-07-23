import React from "react";
import { SchoolIdentity } from "../types";
import { BookOpen, Calendar, Settings, Zap, CheckCircle2, FileText, Layers, FileSpreadsheet, BookmarkCheck, Newspaper } from "lucide-react";

interface HeaderProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
  identity: SchoolIdentity;
  onOpenIdentityModal: () => void;
  onQuickJumpRPM: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeStep,
  setActiveStep,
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
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-800 flex items-center justify-center border border-emerald-700">
            <BookOpen className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-white">Smart RPM</h1>
              <span className="bg-emerald-800 text-emerald-200 text-[11px] font-medium px-2 py-0.5 rounded border border-emerald-700">
                Kurikulum Merdeka 2026
              </span>
            </div>
            <p className="text-xs text-emerald-200/80 hidden sm:block">
              Rencana Pembelajaran Mendalam & Pengelolaan Kurikulum Guru
            </p>
          </div>
        </div>

        {/* Header Actions */}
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

          {/* Shortcut Button: Pintas ke RPM (Orange Special Button Gradient) */}
          <button
            onClick={onQuickJumpRPM}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg text-xs shadow-md shadow-orange-500/20 transition-all transform active:scale-95 border border-amber-400/40"
            title="Langsung susun Modul RPM jika sudah punya TP"
          >
            <Zap className="w-3.5 h-3.5 fill-current text-slate-950" />
            <span>Pintas: Sudah Punya TP ➔ RPM</span>
          </button>
        </div>
      </div>

      {/* Stepped Navigation */}
      <div className="bg-emerald-950 border-t border-emerald-800/80 px-4 sm:px-6 overflow-x-auto scrollbar-none">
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
    </header>
  );
};
