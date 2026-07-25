import React, { useState, useEffect } from "react";
import { ATPItem, SchoolIdentity, KKTPData } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, BookmarkCheck, Download, Printer, ArrowRight, RefreshCw, CheckCircle2 } from "lucide-react";

interface Step4Props {
  atpList: ATPItem[];
  identity: SchoolIdentity;
  onProceedToRPM: () => void;
  onProceedToJurnal?: () => void;
}

export const Step4KKTP: React.FC<Step4Props> = ({
  atpList,
  identity,
  onProceedToRPM,
  onProceedToJurnal,
}) => {
  const [selectedTpIndex, setSelectedTpIndex] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [kktpData, setKktpData] = useState<KKTPData | null>(null);

  const activeAtp = atpList[selectedTpIndex] || atpList[0];

  const handleGenerateKKTP = async () => {
    if (!activeAtp) return;
    setIsGenerating(true);

    try {
      const res = await fetch("/api/generate-kktp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tpText: activeAtp.tpText,
          materi: activeAtp.materiTopik,
          jenjang: identity.satuanPendidikan,
          fase: activeAtp.elemen,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setKktpData(json.data);
      }
    } catch (err) {
      console.error(err);
      // Fallback rubric
      setKktpData({
        tpText: activeAtp?.tpText || "Tujuan Pembelajaran",
        materi: activeAtp?.materiTopik || "Topik Utama",
        deskripsiSikapKinerja: "Peserta didik dapat menunjukkan penguasaan materi sesuai indikator.",
        rubrik: [
          {
            aspek: "Pemahaman Konsep Utama",
            perluBimbingan: "Belum menunjukkan pemahaman terhadap materi dasar.",
            cukup: "Menunjukkan pemahaman terhadap sebagian materi dasar.",
            baik: "Memahami seluruh materi dasar dengan tepat.",
            sangatBaik: "Menguasai materi dasar dan mampu menjelaskan ulang secara terstruktur."
          },
          {
            aspek: "Penerapan & Keterampilan Praktis",
            perluBimbingan: "Memerlukan bimbingan penuh saat mengerjakan tugas.",
            cukup: "Mampu mengerjakan tugas dengan sedikit bantuan.",
            baik: "Mampu mengerjakan tugas mandiri secara konsisten.",
            sangatBaik: "Mampu mengaplikasikan dalam situasi kontekstual baru."
          }
        ],
        intervalNilai: [
          { rentang: "0 - 60%", kategori: "Perlu Bimbingan (Remedial Seluruh Bagian)" },
          { rentang: "61 - 74%", kategori: "Cukup (Remedial Bagian yang Belum Tuntas)" },
          { rentang: "75 - 88%", kategori: "Baik (Sudah Mencapai Ketuntasan)" },
          { rentang: "89 - 100%", kategori: "Sangat Baik (Pengayaan)" }
        ]
      });
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (activeAtp) {
      handleGenerateKKTP();
    }
  }, [selectedTpIndex, atpList]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 4: Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Rubrik & Kriteria Ketercapaian (KKTP)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Menyusun deskripsi ketercapaian, rubrik kriteria 4 tingkat (Perlu Bimbingan, Cukup, Baik, Sangat Baik) dan interval nilai kriteria untuk mengukur ketercapaian siswa.
          </p>
        </div>

        <button
          onClick={handleGenerateKKTP}
          disabled={isGenerating}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> : <Sparkles className="w-4 h-4 fill-current text-slate-950" />}
          <span>Generate KKTP (AI)</span>
        </button>
      </div>

      {/* TP Selector Dropdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <label className="text-xs font-bold text-slate-800 shrink-0">Pilih Tujuan Pembelajaran (TP):</label>
            <select
              value={selectedTpIndex}
              onChange={(e) => setSelectedTpIndex(Number(e.target.value))}
              className="px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 font-medium flex-1 sm:max-w-md"
            >
              {atpList.map((atp, idx) => (
                <option key={atp.id} value={idx}>
                  [{atp.tpKode}] - {atp.materiTopik} ({atp.tpText.slice(0, 50)}...)
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportToWord("kktp-official-table", `KKTP_${activeAtp?.tpKode || "TP"}.doc`)}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Word (.doc)</span>
            </button>

            <button
              onClick={() => printDocument("kktp-official-table")}
              className="bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-300 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Official KKTP Document */}
        <div id="kktp-official-table" className="bg-white p-4 font-sans text-slate-900 space-y-6">
          {/* Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP)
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
                <td className="font-bold py-1 w-32">Mata Pelajaran</td>
                <td className="py-1">: {activeAtp?.elemen || "Utama"}</td>
              </tr>
              <tr>
                <td className="font-bold py-1">Kode / Topik TP</td>
                <td className="py-1">: <strong>[{activeAtp?.tpKode}]</strong> {activeAtp?.materiTopik}</td>
                <td className="font-bold py-1">Tahun Pelajaran</td>
                <td className="py-1">: {identity.tahunPelajaran}</td>
              </tr>
              <tr>
                <td className="font-bold py-1">Tujuan Pembelajaran</td>
                <td colSpan={3} className="py-1">: {activeAtp?.tpText}</td>
              </tr>
            </tbody>
          </table>

          {/* Rubrik Table */}
          {kktpData && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-800 border-b pb-1">
                A. Rubrik Penilaian Ketercapaian
              </h4>
              <table className="w-full text-xs border-collapse border border-slate-900">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 border-b border-slate-900">
                    <th className="border border-slate-900 p-2 text-left w-32">Aspek Penilaian</th>
                    <th className="border border-slate-900 p-2 text-left">Perlu Bimbingan (0-60%)</th>
                    <th className="border border-slate-900 p-2 text-left">Cukup (61-74%)</th>
                    <th className="border border-slate-900 p-2 text-left">Baik (75-88%)</th>
                    <th className="border border-slate-900 p-2 text-left">Sangat Baik (89-100%)</th>
                  </tr>
                </thead>
                <tbody>
                  {kktpData.rubrik && kktpData.rubrik.map((r, i) => (
                    <tr key={i} className="border-b border-slate-800">
                      <td className="border border-slate-800 p-2 font-bold bg-slate-50">{r.aspek}</td>
                      <td className="border border-slate-800 p-2 text-slate-700">{r.perluBimbingan}</td>
                      <td className="border border-slate-800 p-2 text-slate-800">{r.cukup}</td>
                      <td className="border border-slate-800 p-2 text-slate-900 font-medium">{r.baik}</td>
                      <td className="border border-slate-800 p-2 text-emerald-900 font-bold bg-emerald-50/50">{r.sangatBaik}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4 className="text-xs font-bold uppercase text-slate-800 border-b pb-1 pt-2">
                B. Kriteria Interval Ketercapaian
              </h4>
              <table className="w-full text-xs border-collapse border border-slate-900">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 border-b border-slate-900">
                    <th className="border border-slate-900 p-2 text-center w-28">Interval Nilai</th>
                    <th className="border border-slate-900 p-2 text-left">Kategori & Intervensi Pembelajaran</th>
                  </tr>
                </thead>
                <tbody>
                  {kktpData.intervalNilai && kktpData.intervalNilai.map((item, i) => (
                    <tr key={i} className="border-b border-slate-800">
                      <td className="border border-slate-800 p-2 text-center font-bold">{item.rentang}</td>
                      <td className="border border-slate-800 p-2 font-medium">{item.kategori}</td>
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
            onClick={onProceedToRPM}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center space-x-2 transition-all"
          >
            <span>Modul RPM (Langkah 5)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {onProceedToJurnal && (
            <button
              onClick={onProceedToJurnal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition-all transform hover:scale-[1.01]"
            >
              <span>Lanjut ke Langkah 6: 📖 Jurnal Harian Mengajar Guru</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
