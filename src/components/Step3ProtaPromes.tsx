import React, { useState, useEffect } from "react";
import { ATPItem, SchoolIdentity, ProtaPromesData } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, FileSpreadsheet, Download, Printer, ArrowRight, Calendar, CheckCircle2, RefreshCw } from "lucide-react";

interface Step3Props {
  atpList: ATPItem[];
  identity: SchoolIdentity;
  onProceedToKKTP: () => void;
  onProceedToRPM: () => void;
}

const BULAN_S1 = ["Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_S2 = ["Januari", "Februari", "Maret", "April", "Mei", "Juni"];

export const Step3ProtaPromes: React.FC<Step3Props> = ({
  atpList,
  identity,
  onProceedToKKTP,
  onProceedToRPM,
}) => {
  const [activeTab, setActiveTab] = useState<"PROTA" | "PROMES">("PROTA");
  const [activePromesSem, setActivePromesSem] = useState<1 | 2>(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const [protaPromesData, setProtaPromesData] = useState<ProtaPromesData>({
    protaSummary: "Distribusi alokasi waktu tahunan berdasarkan Kurikulum Merdeka.",
    semester1: [],
    semester2: [],
  });

  // Calculate or generate Prota & Promes
  const handleGenerateProtaPromes = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-prota-promes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          atpList,
          totalHariEfektifS1: identity.alokasiHariEfektifS1 || 18,
          totalHariEfektifS2: identity.alokasiHariEfektifS2 || 16,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setProtaPromesData(json.data);
      }
    } catch (err) {
      console.error(err);
      // Fallback manual mapping if API offline
      const s1 = atpList.filter((a) => a.semester === 1).map((a, i) => ({
        bulan: BULAN_S1[i % BULAN_S1.length],
        mingguKe: (i % 4) + 1,
        materi: a.materiTopik,
        tpKode: a.tpKode,
        jp: 4,
        keterangan: "Tatap Muka & Asesmen",
      }));

      const s2 = atpList.filter((a) => a.semester === 2).map((a, i) => ({
        bulan: BULAN_S2[i % BULAN_S2.length],
        mingguKe: (i % 4) + 1,
        materi: a.materiTopik,
        tpKode: a.tpKode,
        jp: 4,
        keterangan: "Tatap Muka & Asesmen",
      }));

      setProtaPromesData({
        protaSummary: "Alokasi waktu terbagi seimbang sesuai minggu efektif.",
        semester1: s1,
        semester2: s2,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (atpList.length > 0) {
      handleGenerateProtaPromes();
    }
  }, [atpList]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 3: Program Tahunan & Program Semester</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Program Tahunan (Prota) & Program Semester (Promes)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Menghitung distribusi jam pelajaran berdasarkan minggu/hari efektif sekolah di Tahun Pelajaran <strong>{identity.tahunPelajaran}</strong>.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleGenerateProtaPromes}
            disabled={isGenerating}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> : <Sparkles className="w-4 h-4 fill-current text-slate-950" />}
            <span>Kalkulasi Ulang (AI)</span>
          </button>
        </div>
      </div>

      {/* Tabs View Prota / Promes */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab("PROTA")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === "PROTA"
                  ? "bg-emerald-800 text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              📅 Program Tahunan (PROTA)
            </button>
            <button
              onClick={() => setActiveTab("PROMES")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === "PROMES"
                  ? "bg-emerald-800 text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              🗓️ Program Semester (PROMES)
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportToWord("prota-promes-doc-table", `${activeTab}_${identity.tahunPelajaran.replace("/", "_")}.doc`)}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Word (.doc)</span>
            </button>

            <button
              onClick={() => printDocument("prota-promes-doc-table")}
              className="bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Official Document */}
        <div id="prota-promes-doc-table" className="bg-white p-4 font-sans text-slate-900 space-y-6">
          {/* Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              {activeTab === "PROTA" ? "PROGRAM TAHUNAN (PROTA)" : `PROGRAM SEMESTER (PROMES) - SEMESTER ${activePromesSem}`}
            </h2>
            <h3 className="text-sm font-semibold text-slate-800">
              KURIKULUM MERDEKA {identity.tahunPelajaran.toUpperCase()}
            </h3>
            <p className="text-xs font-bold text-slate-700">{identity.satuanPendidikan}</p>
          </div>

          {/* Identity Table */}
          <table className="w-full text-xs mb-4 border-none">
            <tbody>
              <tr>
                <td className="font-bold py-1 w-36">Satuan Pendidikan</td>
                <td className="py-1">: {identity.satuanPendidikan}</td>
                <td className="font-bold py-1 w-32">Tahun Pelajaran</td>
                <td className="py-1">: {identity.tahunPelajaran}</td>
              </tr>
            </tbody>
          </table>

          {/* Content: Prota Table */}
          {activeTab === "PROTA" ? (
            <table className="w-full text-xs border-collapse border border-slate-900">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-900">
                  <th className="border border-slate-900 p-2 text-center w-12">No</th>
                  <th className="border border-slate-900 p-2 text-center w-20">Smt</th>
                  <th className="border border-slate-900 p-2 text-left w-28">Kode TP</th>
                  <th className="border border-slate-900 p-2 text-left">Tujuan Pembelajaran (TP) & Lingkup Materi</th>
                  <th className="border border-slate-900 p-2 text-center w-24">Alokasi Waktu</th>
                </tr>
              </thead>
              <tbody>
                {atpList.map((atp, idx) => (
                  <tr key={atp.id} className="border-b border-slate-800">
                    <td className="border border-slate-800 p-2 text-center font-bold">{idx + 1}</td>
                    <td className="border border-slate-800 p-2 text-center font-bold">Sem {atp.semester}</td>
                    <td className="border border-slate-800 p-2 font-bold text-blue-800">{atp.tpKode}</td>
                    <td className="border border-slate-800 p-2 leading-relaxed">
                      <strong>{atp.materiTopik}:</strong> {atp.tpText}
                    </td>
                    <td className="border border-slate-800 p-2 text-center font-bold">{atp.alokasiWaktu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            /* Promes Matrix Table */
            <div className="space-y-4">
              <div className="flex items-center space-x-2 no-print">
                <button
                  onClick={() => setActivePromesSem(1)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg border ${
                    activePromesSem === 1 ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-700"
                  }`}
                >
                  Semester 1 (Ganjil)
                </button>
                <button
                  onClick={() => setActivePromesSem(2)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg border ${
                    activePromesSem === 2 ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-700"
                  }`}
                >
                  Semester 2 (Genap)
                </button>
              </div>

              <table className="w-full text-[10px] border-collapse border border-slate-900">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th rowSpan={2} className="border border-slate-900 p-1 text-center w-8">No</th>
                    <th rowSpan={2} className="border border-slate-900 p-1 text-left w-32">Materi / TP</th>
                    <th rowSpan={2} className="border border-slate-900 p-1 text-center w-10">JP</th>
                    {(activePromesSem === 1 ? BULAN_S1 : BULAN_S2).map((b) => (
                      <th key={b} colSpan={4} className="border border-slate-900 p-1 text-center">
                        {b}
                      </th>
                    ))}
                  </tr>
                  <tr className="bg-slate-50 text-slate-800">
                    {[1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4].map((m, i) => (
                      <th key={i} className="border border-slate-900 p-0.5 text-center w-5">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(activePromesSem === 1 ? protaPromesData.semester1 : protaPromesData.semester2).map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-800">
                      <td className="border border-slate-800 p-1 text-center font-bold">{idx + 1}</td>
                      <td className="border border-slate-800 p-1 font-medium">{item.materi || item.tpKode}</td>
                      <td className="border border-slate-800 p-1 text-center font-bold">{item.jp || 4}</td>
                      {Array.from({ length: 24 }).map((_, mIdx) => {
                        const isFilled = (mIdx % 4) + 1 === item.mingguKe;
                        return (
                          <td
                            key={mIdx}
                            className={`border border-slate-800 text-center font-bold ${
                              isFilled ? "bg-emerald-200 text-emerald-900" : ""
                            }`}
                          >
                            {isFilled ? "✓" : ""}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Signature Block */}
          <div className="pt-8 text-xs">
            <table className="w-full border-none">
              <tbody>
                <tr>
                  <td className="w-1/2 text-center border-none align-top">
                    <p className="mb-1">Mengetahui,</p>
                    <p className="font-bold mb-16">Kepala {identity.satuanPendidikan}</p>
                    <p className="font-bold underline text-sm">{identity.namaKepalaSekolah}</p>
                    <p>NIP. {identity.nipKepalaSekolah}</p>
                  </td>
                  <td className="w-1/2 text-center border-none align-top">
                    <p className="mb-1">{identity.kotaPenetapan}, {identity.tanggalPenetapan}</p>
                    <p className="font-bold mb-16">Guru Mata Pelajaran / Kelas</p>
                    <p className="font-bold underline text-sm">{identity.namaGuru}</p>
                    <p>NIP. {identity.nipGuru}</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Step Progression */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onProceedToKKTP}
            className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all"
          >
            Lanjut ke Langkah 4: Kriteria Ketercapaian (KKTP)
          </button>

          <button
            onClick={onProceedToRPM}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 flex items-center space-x-2 transition-all transform hover:scale-[1.01]"
          >
            <span>Langsung Susun Modul RPM (Langkah 5)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
