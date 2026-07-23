import React, { useState, useEffect } from "react";
import { CPData, TPItem, DimensiProfil, Jenjang, Fase } from "../types";
import { CP_DATABASE } from "../data/cpDatabase";
import { Sparkles, Layers, CheckCircle2, Plus, Trash2, Edit3, ArrowRight, ShieldCheck, AlertCircle, RefreshCw } from "lucide-react";

interface Step1Props {
  onProceedToATP: (selectedTPs: TPItem[], activeCP: CPData) => void;
  savedTPs: TPItem[];
  currentCP: CPData | null;
}

const ALL_DIMENSI: DimensiProfil[] = [
  "Keimanan dan ketakwaan",
  "Kewargaan",
  "Penalaran kritis",
  "Kreativitas",
  "Kolaborasi",
  "Kemandirian",
  "Kesehatan",
  "Komunikasi",
];

export const Step1CPToTP: React.FC<Step1Props> = ({
  onProceedToATP,
  savedTPs,
  currentCP,
}) => {
  const [selectedJenjang, setSelectedJenjang] = useState<Jenjang>("SD");
  const [selectedFase, setSelectedFase] = useState<Fase>("Fase B");
  const [selectedMapel, setSelectedMapel] = useState<string>("IPAS (Ilmu Pengetahuan Alam dan Sosial)");
  const [selectedCPId, setSelectedCPId] = useState<string>("");
  
  const [cpText, setCpText] = useState<string>("");
  const [elemenText, setElemenText] = useState<string>("");
  const [kelasText, setKelasText] = useState<string>("");

  const [tpList, setTpList] = useState<TPItem[]>(savedTPs);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Custom add TP form state
  const [editingTpId, setEditingTpId] = useState<string | null>(null);
  const [newTpKode, setNewTpKode] = useState("");
  const [newTpLingkup, setNewTpLingkup] = useState("");
  const [newTpText, setNewTpText] = useState("");
  const [newTpAlokasi, setNewTpAlokasi] = useState("4 JP");
  const [newTpDimensi, setNewTpDimensi] = useState<DimensiProfil[]>(["Penalaran kritis", "Kolaborasi"]);

  // Filter database based on Jenjang & Fase
  const availableCPs = CP_DATABASE.filter(
    (item) => item.jenjang === selectedJenjang && item.fase === selectedFase
  );

  // Auto select first CP if filter changes
  useEffect(() => {
    if (availableCPs.length > 0) {
      const match = availableCPs[0];
      setSelectedCPId(match.id);
      setSelectedMapel(match.mapel);
      setCpText(match.cpText);
      setElemenText(match.elemen);
      setKelasText(match.kelas);
    }
  }, [selectedJenjang, selectedFase]);

  // Handle CP Selection change
  const handleSelectCP = (cpId: string) => {
    setSelectedCPId(cpId);
    const match = CP_DATABASE.find((c) => c.id === cpId);
    if (match) {
      setSelectedMapel(match.mapel);
      setCpText(match.cpText);
      setElemenText(match.elemen);
      setKelasText(match.kelas);
    }
  };

  // Generate TPs using AI
  const handleGenerateAI = async () => {
    if (!cpText.trim()) {
      setErrorMessage("Harap masukkan atau pilih Capaian Pembelajaran (CP) terlebih dahulu.");
      return;
    }

    setIsGenerating(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/generate-tp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cpText,
          mapel: selectedMapel,
          jenjang: selectedJenjang,
          fase: selectedFase,
          elemen: elemenText,
        }),
      });

      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const generated: TPItem[] = json.data.map((item: any, idx: number) => ({
          id: `tp-${Date.now()}-${idx}`,
          kode: item.kode || `TP.${idx + 1}`,
          lingkupMateri: item.lingkupMateri || "Lingkup Materi",
          tpText: item.tpText,
          dimensiProfil: item.dimensiProfil || ["Penalaran kritis", "Kreativitas"],
          alokasiWaktu: item.alokasiWaktu || "4 JP",
          selected: true,
        }));
        setTpList(generated);
      } else {
        throw new Error(json.error || "Format AI tidak valid.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Gagal menghasilkan TP via AI. Silakan coba lagi.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Toggle selection for a TP
  const toggleSelectTP = (id: string) => {
    setTpList((prev) =>
      prev.map((tp) => (tp.id === id ? { ...tp, selected: !tp.selected } : tp))
    );
  };

  // Delete TP
  const handleDeleteTP = (id: string) => {
    setTpList((prev) => prev.filter((tp) => tp.id !== id));
  };

  // Add or Update manual TP
  const handleSaveManualTP = () => {
    if (!newTpText.trim()) return;

    if (editingTpId) {
      setTpList((prev) =>
        prev.map((tp) =>
          tp.id === editingTpId
            ? {
                ...tp,
                kode: newTpKode || tp.kode,
                lingkupMateri: newTpLingkup || tp.lingkupMateri,
                tpText: newTpText,
                alokasiWaktu: newTpAlokasi,
                dimensiProfil: newTpDimensi,
              }
            : tp
        )
      );
      setEditingTpId(null);
    } else {
      const newItem: TPItem = {
        id: `tp-manual-${Date.now()}`,
        kode: newTpKode || `TP.${tpList.length + 1}`,
        lingkupMateri: newTpLingkup || "Materi Umum",
        tpText: newTpText,
        dimensiProfil: newTpDimensi.length > 0 ? newTpDimensi : ["Penalaran kritis"],
        alokasiWaktu: newTpAlokasi || "4 JP",
        selected: true,
      };
      setTpList((prev) => [...prev, newItem]);
    }

    // Reset form
    setNewTpKode("");
    setNewTpLingkup("");
    setNewTpText("");
    setNewTpAlokasi("4 JP");
    setNewTpDimensi(["Penalaran kritis", "Kolaborasi"]);
  };

  // Toggle Dimensi in form
  const toggleDimensiInForm = (dim: DimensiProfil) => {
    setNewTpDimensi((prev) =>
      prev.includes(dim) ? prev.filter((d) => d !== dim) : [...prev, dim]
    );
  };

  // Start edit
  const handleStartEdit = (tp: TPItem) => {
    setEditingTpId(tp.id);
    setNewTpKode(tp.kode);
    setNewTpLingkup(tp.lingkupMateri);
    setNewTpText(tp.tpText);
    setNewTpAlokasi(tp.alokasiWaktu);
    setNewTpDimensi(tp.dimensiProfil);
  };

  // Submit & Proceed
  const handleProceed = () => {
    const selected = tpList.filter((tp) => tp.selected);
    if (selected.length === 0) {
      alert("Pilih minimal 1 Tujuan Pembelajaran (TP) untuk melanjutkan ke ATP.");
      return;
    }
    const cpDataObj: CPData = {
      id: selectedCPId || `cp-${Date.now()}`,
      jenjang: selectedJenjang,
      fase: selectedFase,
      kelas: kelasText || "Semua Kelas",
      mapel: selectedMapel,
      elemen: elemenText || "Utama",
      cpText: cpText,
    };

    onProceedToATP(selected, cpDataObj);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner / Step Overview */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 space-y-1">
        <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
          <Layers className="w-3.5 h-3.5 text-emerald-700" />
          <span>Langkah 1: Analisis CP ➔ Generate TP AI</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Capaian Pembelajaran (CP) & Generasi AI TP</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Pilih jenjang, mata pelajaran, dan elemen sesuai Kurikulum Merdeka terbaru. Sistem akan menganalisis CP menjadi Tujuan Pembelajaran (TP) terstruktur beserta <strong>8 Dimensi Profil Lulusan</strong>.
        </p>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Layers className="w-4 h-4 text-emerald-600" />
          <span>Filter Capaian Pembelajaran (CP) Resmi Kurikulum Merdeka</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Jenjang */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              1. Pilih Jenjang Sekolah
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["PAUD", "SD", "SMP", "SMA_SMK"] as Jenjang[]).map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => {
                    setSelectedJenjang(j);
                    if (j === "PAUD") setSelectedFase("Fase Fondasi");
                    else if (j === "SD") setSelectedFase("Fase B");
                    else if (j === "SMP") setSelectedFase("Fase D");
                    else if (j === "SMA_SMK") setSelectedFase("Fase E");
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                    selectedJenjang === j
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200"
                  }`}
                >
                  {j === "SMA_SMK" ? "SMA / SMK" : j}
                </button>
              ))}
            </div>
          </div>

          {/* Fase */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              2. Pilih Fase Kurikulum
            </label>
            <select
              value={selectedFase}
              onChange={(e) => setSelectedFase(e.target.value as Fase)}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
            >
              {selectedJenjang === "PAUD" && <option value="Fase Fondasi">Fase Fondasi (TK A / B)</option>}
              {selectedJenjang === "SD" && (
                <>
                  <option value="Fase A">Fase A (Kelas 1 - 2 SD)</option>
                  <option value="Fase B">Fase B (Kelas 3 - 4 SD)</option>
                  <option value="Fase C">Fase C (Kelas 5 - 6 SD)</option>
                </>
              )}
              {selectedJenjang === "SMP" && <option value="Fase D">Fase D (Kelas 7 - 9 SMP)</option>}
              {selectedJenjang === "SMA_SMK" && (
                <>
                  <option value="Fase E">Fase E (Kelas 10 SMA/SMK)</option>
                  <option value="Fase F">Fase F (Kelas 11 - 12 SMA/SMK)</option>
                </>
              )}
            </select>
          </div>

          {/* Preset Database Preset Select */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              3. Pilih Mata Pelajaran & Elemen CP
            </label>
            <select
              value={selectedCPId}
              onChange={(e) => handleSelectCP(e.target.value)}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
            >
              {availableCPs.length === 0 ? (
                <option value="">(Tidak ada preset, isi teks CP kustom di bawah)</option>
              ) : (
                availableCPs.map((cp) => (
                  <option key={cp.id} value={cp.id}>
                    {cp.mapel} - Elemen: {cp.elemen} ({cp.kelas})
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* CP Text Editor Box */}
        <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-950">
              Teks Capaian Pembelajaran (CP)
            </span>
            <span className="text-[11px] text-emerald-700 italic">
              *Dapat disunting atau ditulis kustom jika diperlukan
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Nama Mata Pelajaran</label>
              <input
                type="text"
                value={selectedMapel}
                onChange={(e) => setSelectedMapel(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Elemen CP</label>
              <input
                type="text"
                value={elemenText}
                onChange={(e) => setElemenText(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Kelas</label>
              <input
                type="text"
                value={kelasText}
                onChange={(e) => setKelasText(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <textarea
            rows={4}
            value={cpText}
            onChange={(e) => setCpText(e.target.value)}
            placeholder="Ketik atau tempel teks Capaian Pembelajaran di sini..."
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed font-sans"
          />

          {/* Generate Button (Orange Special Button) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs text-emerald-800 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Memenuhi ketentuan Kurikulum Merdeka & 8 Dimensi Profil Lulusan</span>
            </div>

            <button
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 text-xs font-bold px-5 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Menganalisis & Menerjemahkan CP ke TP...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950 fill-current" />
                  <span>1-Click Generate AI Tujuan Pembelajaran (TP)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Generated TP Results List */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
              <span>Daftar Tujuan Pembelajaran (TP) Hasil Analisis</span>
            </h3>
            <p className="text-xs text-slate-500">
              Pilih minimal 4 TP yang sesuai untuk setiap CP per lingkup materi. Anda dapat menambah, mengedit, atau menghapus TP.
            </p>
          </div>

          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
            Terpilih: {tpList.filter((t) => t.selected).length} dari {tpList.length} TP
          </span>
        </div>

        {/* TP Cards List */}
        {tpList.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
            <Sparkles className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs font-medium text-slate-600">
              Belum ada TP tergenerasi. Klik tombol <strong>"1-Click Generate AI"</strong> di atas atau tambah TP secara manual.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {tpList.map((tp) => (
              <div
                key={tp.id}
                className={`rounded-xl border p-4 transition-all ${
                  tp.selected
                    ? "bg-emerald-50/60 border-emerald-300 shadow-sm"
                    : "bg-slate-50/50 border-slate-200 opacity-75"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={tp.selected ?? true}
                      onChange={() => toggleSelectTP(tp.id)}
                      className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-emerald-800 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                          {tp.kode}
                        </span>
                        <span className="bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-medium px-2.5 py-0.5 rounded-md">
                          Topik: {tp.lingkupMateri}
                        </span>
                        <span className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded-md border border-slate-200">
                          ⏱️ {tp.alokasiWaktu}
                        </span>
                      </div>

                      <p className="text-xs text-slate-800 font-medium leading-relaxed">
                        {tp.tpText}
                      </p>

                      {/* 8 Dimensi Badges */}
                      <div className="pt-1 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-slate-500 font-semibold mr-1">
                          Dimensi Profil Lulusan:
                        </span>
                        {tp.dimensiProfil && tp.dimensiProfil.map((dim) => (
                          <span
                            key={dim}
                            className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          >
                            ✓ {dim}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      onClick={() => handleStartEdit(tp)}
                      className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-100/50 rounded-lg transition-colors"
                      title="Edit TP"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteTP(tp.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-100/50 rounded-lg transition-colors"
                      title="Hapus TP"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Manual Add / Edit TP Form */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <div className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>{editingTpId ? "Edit Tujuan Pembelajaran" : "Tambah Tujuan Pembelajaran Manual"}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Kode TP</label>
              <input
                type="text"
                value={newTpKode}
                onChange={(e) => setNewTpKode(e.target.value)}
                placeholder="Contoh: TP.1"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Lingkup Materi / Topik</label>
              <input
                type="text"
                value={newTpLingkup}
                onChange={(e) => setNewTpLingkup(e.target.value)}
                placeholder="Contoh: Bagian Tubuh Tumbuhan"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Alokasi Waktu</label>
              <input
                type="text"
                value={newTpAlokasi}
                onChange={(e) => setNewTpAlokasi(e.target.value)}
                placeholder="Contoh: 4 JP"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">Teks Tujuan Pembelajaran (TP)</label>
            <textarea
              rows={2}
              value={newTpText}
              onChange={(e) => setNewTpText(e.target.value)}
              placeholder="Peserta didik mampu menganalisis..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Dimensi Selector */}
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Pilih Dimensi Profil Lulusan yang Ditumbuhkan:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_DIMENSI.map((dim) => {
                const isSelected = newTpDimensi.includes(dim);
                return (
                  <button
                    key={dim}
                    type="button"
                    onClick={() => toggleDimensiInForm(dim)}
                    className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-all ${
                      isSelected
                        ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                        : "bg-white text-slate-600 border-slate-300 hover:bg-emerald-50"
                    }`}
                  >
                    {isSelected ? "✓ " : "+ "}
                    {dim}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            {editingTpId && (
              <button
                type="button"
                onClick={() => {
                  setEditingTpId(null);
                  setNewTpKode("");
                  setNewTpText("");
                }}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-lg"
              >
                Batal
              </button>
            )}
            <button
              type="button"
              onClick={handleSaveManualTP}
              className="bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
            >
              {editingTpId ? "Simpan Perubahan TP" : "Tambah TP ke Daftar"}
            </button>
          </div>
        </div>

        {/* Action Button to Step 2 */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={handleProceed}
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-700/20 flex items-center space-x-2 transition-all transform hover:scale-[1.01]"
          >
            <span>Lanjut ke Langkah 2: Susun Alur Tujuan Pembelajaran (ATP)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
