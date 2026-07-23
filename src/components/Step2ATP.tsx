import React, { useState, useEffect } from "react";
import { CPData, TPItem, ATPItem, SchoolIdentity } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, ArrowUpDown, MoveUp, MoveDown, FileText, Printer, Download, ArrowRight, RefreshCw, CheckCircle2 } from "lucide-react";

interface Step2Props {
  selectedTPs: TPItem[];
  activeCP: CPData | null;
  identity: SchoolIdentity;
  atpList: ATPItem[];
  setAtpList: React.Dispatch<React.SetStateAction<ATPItem[]>>;
  onProceedToProta: () => void;
  onProceedToRPM: () => void;
}

export const Step2ATP: React.FC<Step2Props> = ({
  selectedTPs,
  activeCP,
  identity,
  atpList,
  setAtpList,
  onProceedToProta,
  onProceedToRPM,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Initialize ATP list from selected TPs if empty
  useEffect(() => {
    if (atpList.length === 0 && selectedTPs.length > 0) {
      const initial: ATPItem[] = selectedTPs.map((tp, idx) => ({
        id: `atp-${Date.now()}-${idx}`,
        urutan: idx + 1,
        elemen: activeCP?.elemen || "Utama",
        cpText: activeCP?.cpText || "",
        tpKode: tp.kode,
        tpText: tp.tpText,
        materiTopik: tp.lingkupMateri,
        atpDeskripsi: `Alur pembelajaran ${idx + 1}: memahami ${tp.lingkupMateri} secara berurutan.`,
        alokasiWaktu: tp.alokasiWaktu || "4 JP",
        semester: idx < Math.ceil(selectedTPs.length / 2) ? 1 : 2,
      }));
      setAtpList(initial);
    }
  }, [selectedTPs, activeCP]);

  // AI Automatic Sequencing
  const handleAutoSequenceAI = async () => {
    if (selectedTPs.length === 0) return;
    setIsGenerating(true);

    try {
      const res = await fetch("/api/generate-atp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tpList: selectedTPs,
          mapel: activeCP?.mapel || "Mata Pelajaran",
          jenjang: activeCP?.jenjang || "SD",
          fase: activeCP?.fase || "Fase B",
        }),
      });

      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const formatted: ATPItem[] = json.data.map((item: any, idx: number) => ({
          id: item.id || `atp-ai-${Date.now()}-${idx}`,
          urutan: idx + 1,
          elemen: item.elemen || activeCP?.elemen || "Elemen Utama",
          cpText: item.cpText || activeCP?.cpText || "",
          tpKode: item.tpKode || `TP.${idx + 1}`,
          tpText: item.tpText,
          materiTopik: item.materiTopik || "Topik Materi",
          atpDeskripsi: item.atpDeskripsi || "Sistematis",
          alokasiWaktu: item.alokasiWaktu || "4 JP",
          semester: item.semester === 2 ? 2 : 1,
        }));
        setAtpList(formatted);
      }
    } catch (err) {
      console.error(err);
      alert("Gagal mengurutkan ATP dengan AI, menggunakan urutan standar.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Reorder helpers
  const moveItem = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= atpList.length) return;
    const updated = [...atpList];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);

    // Re-index urutan
    const reindexed = updated.map((item, idx) => ({
      ...item,
      urutan: idx + 1,
    }));

    setAtpList(reindexed);
  };

  // HTML Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    moveItem(draggedIndex, index);
    setDraggedIndex(null);
  };

  // Update field
  const handleUpdateAtpField = (id: string, field: keyof ATPItem, value: any) => {
    setAtpList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <FileText className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 2: Alur Tujuan Pembelajaran (ATP)</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Penyusunan ATP Sistematis & Drag n Drop</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Atur urutan alur materi pembelajaran sesuai kebutuhan kelas dengan fitur <strong>Drag and Drop</strong> atau panah navigasi. Hasilnya disajikan secara resmi dalam bentuk tabel lengkap dengan Alokasi Waktu dan Tanda Tangan Resmi.
          </p>
        </div>

        <button
          onClick={handleAutoSequenceAI}
          disabled={isGenerating}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95"
        >
          {isGenerating ? (
            <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
          ) : (
            <Sparkles className="w-4 h-4 fill-current text-slate-950" />
          )}
          <span>Urutkan Logis Otomatis (AI)</span>
        </button>
      </div>

      {/* ATP Drag n Drop Table / List */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-5 h-5 text-teal-600" />
            <h3 className="text-base font-bold text-slate-800">
              Atur Urutan ATP (Tarik / Drag baris untuk memindahkan)
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportToWord("atp-official-table", `ATP_${activeCP?.mapel || "Kurikulum"}.doc`)}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Word (.doc)</span>
            </button>

            <button
              onClick={() => printDocument("atp-official-table")}
              className="bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {/* Reordering Cards / Rows */}
        <div className="space-y-3">
          {atpList.map((item, index) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              className={`bg-slate-50 hover:bg-slate-100/80 rounded-xl border p-4 transition-all cursor-move ${
                draggedIndex === index ? "border-teal-500 bg-teal-50/50 shadow-md" : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="bg-blue-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded">
                    {item.tpKode}
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-[11px] font-semibold px-2 py-0.5 rounded border border-amber-200">
                    Elemen: {item.elemen}
                  </span>
                </div>

                {/* Move Controls */}
                <div className="flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={() => moveItem(index, index - 1)}
                    disabled={index === 0}
                    className="p-1 text-slate-500 hover:bg-slate-200 rounded disabled:opacity-30"
                    title="Naikkan Urutan"
                  >
                    <MoveUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, index + 1)}
                    disabled={index === atpList.length - 1}
                    className="p-1 text-slate-500 hover:bg-slate-200 rounded disabled:opacity-30"
                    title="Turunkan Urutan"
                  >
                    <MoveDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                    Tujuan Pembelajaran (TP)
                  </label>
                  <p className="font-medium text-slate-800">{item.tpText}</p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                    Materi / Topik Utama
                  </label>
                  <input
                    type="text"
                    value={item.materiTopik}
                    onChange={(e) => handleUpdateAtpField(item.id, "materiTopik", e.target.value)}
                    className="w-full px-2.5 py-1 text-xs rounded border border-slate-300 bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                      Alokasi Waktu
                    </label>
                    <input
                      type="text"
                      value={item.alokasiWaktu}
                      onChange={(e) => handleUpdateAtpField(item.id, "alokasiWaktu", e.target.value)}
                      className="w-full px-2 py-1 text-xs rounded border border-slate-300 bg-white text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                      Semester
                    </label>
                    <select
                      value={item.semester}
                      onChange={(e) => handleUpdateAtpField(item.id, "semester", Number(e.target.value))}
                      className="w-full px-1.5 py-1 text-xs rounded border border-slate-300 bg-white font-medium"
                    >
                      <option value={1}>Smt 1</option>
                      <option value={2}>Smt 2</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Table Document Printable View */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-md space-y-6 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            Pratinjau Dokumen Cetak Resmi ATP
          </h3>
          <span className="text-xs text-slate-500">Formasi Tabel + Kolom Tanda Tangan Guru & Kepsek</span>
        </div>

        {/* Document Body Container for Export/Print */}
        <div id="atp-official-table" className="bg-white p-4 font-sans text-slate-900 space-y-6">
          {/* KOP Sekolah */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              ALUR TUJUAN PEMBELAJARAN (ATP)
            </h2>
            <h3 className="text-sm font-semibold text-slate-800">
              KURIKULUM MERDEKA {identity.tahunPelajaran.toUpperCase()}
            </h3>
            <p className="text-xs font-bold text-slate-700">{identity.satuanPendidikan}</p>
          </div>

          {/* Identitas Pembelajaran Table */}
          <table className="w-full text-xs mb-4 border-none">
            <tbody>
              <tr>
                <td className="font-bold py-1 w-36">Satuan Pendidikan</td>
                <td className="py-1">: {identity.satuanPendidikan}</td>
                <td className="font-bold py-1 w-32">Kelas / Fase</td>
                <td className="py-1">: {activeCP?.kelas || "Semua"} / {activeCP?.fase || "Fase B"}</td>
              </tr>
              <tr>
                <td className="font-bold py-1">Mata Pelajaran</td>
                <td className="py-1">: {activeCP?.mapel || "Mata Pelajaran"}</td>
                <td className="font-bold py-1">Tahun Pelajaran</td>
                <td className="py-1">: {identity.tahunPelajaran}</td>
              </tr>
            </tbody>
          </table>

          {/* Official ATP Table */}
          <table className="w-full text-xs border-collapse border border-slate-900">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-900">
                <th className="border border-slate-900 p-2 text-center w-10">No</th>
                <th className="border border-slate-900 p-2 text-left w-32">Elemen</th>
                <th className="border border-slate-900 p-2 text-left">Capaian Pembelajaran (CP)</th>
                <th className="border border-slate-900 p-2 text-left">Tujuan Pembelajaran (TP)</th>
                <th className="border border-slate-900 p-2 text-left w-36">Materi / Topik</th>
                <th className="border border-slate-900 p-2 text-center w-20">Alokasi Waktu</th>
                <th className="border border-slate-900 p-2 text-center w-16">Smt</th>
              </tr>
            </thead>
            <tbody>
              {atpList.map((item, idx) => (
                <tr key={item.id} className="border-b border-slate-800">
                  <td className="border border-slate-800 p-2 text-center font-bold">{idx + 1}</td>
                  <td className="border border-slate-800 p-2 font-semibold">{item.elemen}</td>
                  <td className="border border-slate-800 p-2 leading-relaxed text-[11px]">{item.cpText}</td>
                  <td className="border border-slate-800 p-2 leading-relaxed font-medium">
                    <strong>[{item.tpKode}]</strong> {item.tpText}
                  </td>
                  <td className="border border-slate-800 p-2 font-medium">{item.materiTopik}</td>
                  <td className="border border-slate-800 p-2 text-center font-semibold">{item.alokasiWaktu}</td>
                  <td className="border border-slate-800 p-2 text-center font-bold">{item.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>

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

        {/* Step Progression Buttons */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onProceedToProta}
            className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all"
          >
            Lanjut ke Langkah 3: Prota & Promes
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
