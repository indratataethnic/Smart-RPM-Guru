import React, { useState, useEffect, useMemo } from "react";
import { CPData, TPItem, DimensiProfil, Jenjang, Fase } from "../types";
import {
  CP_DATABASE,
  SUBJECTS_BY_FASE,
  CLASSES_BY_FASE,
  getCPForSubject,
  getCPElementsForSubject,
} from "../data/cpDatabase";
import {
  Sparkles,
  Layers,
  CheckCircle2,
  Plus,
  Trash2,
  Edit3,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  Calendar,
  BookOpen,
  Check,
  Search,
  Copy,
  ChevronDown,
  ChevronUp,
  FileText,
  Filter,
} from "lucide-react";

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
  const [selectedKelasTarget, setSelectedKelasTarget] = useState<string>("Kelas 3 SD");
  const [selectedCPId, setSelectedCPId] = useState<string>("");

  const [cpText, setCpText] = useState<string>("");
  const [elemenText, setElemenText] = useState<string>("");
  const [kelasText, setKelasText] = useState<string>("");

  const [tpList, setTpList] = useState<TPItem[]>(savedTPs);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Semester view tab filter ("ALL" | 1 | 2)
  const [semesterFilter, setSemesterFilter] = useState<"ALL" | 1 | 2>("ALL");

  // Element Inspection state
  const [isElementInspectionOpen, setIsElementInspectionOpen] = useState<boolean>(true);
  const [selectedElementFilter, setSelectedElementFilter] = useState<string>("ALL");
  const [copiedElementId, setCopiedElementId] = useState<string | null>(null);

  // Custom add/edit TP form state
  const [editingTpId, setEditingTpId] = useState<string | null>(null);
  const [newTpBab, setNewTpBab] = useState("");
  const [newTpKode, setNewTpKode] = useState("");
  const [newTpSemester, setNewTpSemester] = useState<1 | 2>(1);
  const [newTpKelas, setNewTpKelas] = useState("");
  const [newTpLingkup, setNewTpLingkup] = useState("");
  const [newTpText, setNewTpText] = useState("");
  const [newTpAlokasi, setNewTpAlokasi] = useState("4 JP");
  const [newTpDimensi, setNewTpDimensi] = useState<DimensiProfil[]>(["Penalaran kritis", "Kolaborasi"]);

  // Available subjects and classes for selected Fase
  const availableSubjects = SUBJECTS_BY_FASE[selectedFase] || [];
  const availableClasses = CLASSES_BY_FASE[selectedFase] || [];

  // Get individual CP element records for the currently selected subject & fase
  const subjectElements = getCPElementsForSubject(selectedJenjang, selectedFase, selectedMapel);

  // Auto select subject and default class when Fase or Jenjang changes
  useEffect(() => {
    const subjects = SUBJECTS_BY_FASE[selectedFase] || [];
    const classes = CLASSES_BY_FASE[selectedFase] || [];
    if (subjects.length > 0) {
      const defaultMapel = subjects[0];
      setSelectedMapel(defaultMapel);
      loadCPForMapel(defaultMapel, selectedJenjang, selectedFase, "ALL");
    }
    if (classes.length > 0) {
      setSelectedKelasTarget(classes[0]);
    }
  }, [selectedJenjang, selectedFase]);

  // Load CP for selected Mapel (Aggregates ALL elements automatically or specific element)
  const loadCPForMapel = (mapel: string, jenjang: Jenjang, fase: Fase, elemenFilter: string = "ALL") => {
    setSelectedElementFilter(elemenFilter);
    const matched = getCPForSubject(jenjang, fase, mapel, elemenFilter);
    setSelectedCPId(matched.id);
    setSelectedMapel(matched.mapel);
    setCpText(matched.cpText);
    setElemenText(matched.elemen);
    setKelasText(matched.kelas);
  };

  // Handle Mapel Selection Change
  const handleSelectMapel = (mapelName: string) => {
    setSelectedMapel(mapelName);
    loadCPForMapel(mapelName, selectedJenjang, selectedFase, "ALL");
  };

  // Handle Element Selection/Filter Change
  const handleSelectSpecificElement = (elemenName: string) => {
    loadCPForMapel(selectedMapel, selectedJenjang, selectedFase, elemenName);
  };

  // Copy element CP text to clipboard
  const handleCopyElementText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedElementId(id);
    setTimeout(() => setCopiedElementId(null), 2000);
  };

  // Generate TPs using AI for 1 FULL ACADEMIC YEAR (Semester 1 & Semester 2 across ALL elements for target Class)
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
          kelasTarget: selectedKelasTarget,
        }),
      });

      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const generated: TPItem[] = json.data.map((item: any, idx: number) => ({
          id: `tp-${Date.now()}-${idx}`,
          bab: item.bab || `BAB ${Math.floor(idx / 4) + 1}: ${item.lingkupMateri || "Modul Utama"}`,
          kode: item.kode || (item.semester === 2 ? `TP.2.${idx + 1}` : `TP.1.${idx + 1}`),
          semester: item.semester === 2 ? 2 : 1,
          kelasTarget: item.kelasTarget || selectedKelasTarget,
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
                bab: newTpBab || tp.bab || "BAB 1: Pemahaman Konsep Utama",
                kode: newTpKode || tp.kode,
                semester: newTpSemester,
                kelasTarget: newTpKelas || selectedKelasTarget,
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
        bab: newTpBab || "BAB 1: Pemahaman Konsep Utama",
        kode: newTpKode || `TP.${newTpSemester}.${tpList.filter((t) => t.semester === newTpSemester).length + 1}`,
        semester: newTpSemester,
        kelasTarget: newTpKelas || selectedKelasTarget,
        lingkupMateri: newTpLingkup || "Materi Umum",
        tpText: newTpText,
        dimensiProfil: newTpDimensi.length > 0 ? newTpDimensi : ["Penalaran kritis"],
        alokasiWaktu: newTpAlokasi || "4 JP",
        selected: true,
      };
      setTpList((prev) => [...prev, newItem]);
    }

    // Reset form
    setNewTpBab("");
    setNewTpKode("");
    setNewTpSemester(1);
    setNewTpKelas("");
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
    setNewTpBab(tp.bab || "BAB 1: Pemahaman Konsep Utama");
    setNewTpKode(tp.kode);
    setNewTpSemester(tp.semester || 1);
    setNewTpKelas(tp.kelasTarget || selectedKelasTarget);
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
      kelas: selectedKelasTarget || kelasText || "Semua Kelas",
      mapel: selectedMapel,
      elemen: elemenText || "Semua Elemen Capaian Pembelajaran",
      cpText: cpText,
    };

    onProceedToATP(selected, cpDataObj);
  };

  // Filter TP list for display based on semester filter
  const displayedTpList = tpList.filter((tp) => {
    if (semesterFilter === "ALL") return true;
    return (tp.semester || 1) === semesterFilter;
  });

  const countS1 = tpList.filter((t) => (t.semester || 1) === 1).length;
  const countS2 = tpList.filter((t) => (t.semester || 1) === 2).length;

  // Group TPs by BAB / Modul Pembelajaran
  const groupedByBab = useMemo<Record<string, TPItem[]>>(() => {
    const groups: Record<string, TPItem[]> = {};
    displayedTpList.forEach((tp) => {
      const babKey = tp.bab || "BAB 1: Pemahaman Konsep Utama";
      if (!groups[babKey]) {
        groups[babKey] = [];
      }
      groups[babKey].push(tp);
    });
    return groups;
  }, [displayedTpList]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner / Step Overview */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <Layers className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 1: Cek CP Terbaru Per Elemen & Generate TP</span>
          </div>
          <span className="bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold px-3 py-0.5 rounded-full flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5 text-amber-600" />
            <span>Sesuai BSKAP No. 032/H/KR/2024 (Semester 1 & 2)</span>
          </span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Analisis CP Terbaru Per Elemen & Distribusi Kelas Target
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Pilih mata pelajaran dan kelas target untuk mengecek <strong>Capaian Pembelajaran (CP) resmi per elemen</strong> sesuai BSKAP 032/H/KR/2024, atau gunakan kombinasi seluruh elemen sekaligus untuk menghasilkan Tujuan Pembelajaran (TP) 1 Tahun Pelajaran.
        </p>
      </div>

      {/* Selector Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Pilih Jenjang, Fase, Mata Pelajaran & Kelas Target</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Jenjang */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              1. Pilih Jenjang Sekolah
            </label>
            <div className="grid grid-cols-2 gap-1.5">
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
                  className={`px-2.5 py-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                    selectedJenjang === j
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200"
                  }`}
                >
                  {j === "SMA_SMK" ? "SMA / SMK" : j}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Fase */}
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

          {/* 3. Mata Pelajaran */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              3. Pilih Mata Pelajaran
            </label>
            <select
              value={selectedMapel}
              onChange={(e) => handleSelectMapel(e.target.value)}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-emerald-300 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/40 font-bold text-emerald-950"
            >
              {availableSubjects.map((subject) => (
                <option key={subject} value={subject}>
                  📚 {subject}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Kelas Target */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              4. Pilih Kelas Target ({selectedFase})
            </label>
            <select
              value={selectedKelasTarget}
              onChange={(e) => setSelectedKelasTarget(e.target.value)}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-amber-300 focus:ring-2 focus:ring-amber-500 bg-amber-50/60 font-bold text-amber-950"
            >
              {availableClasses.map((cls) => (
                <option key={cls} value={cls}>
                  🏫 {cls}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-amber-800 mt-1 font-medium">
              *Membagi TP khusus untuk {selectedKelasTarget} (1 Tahun Pelajaran)
            </p>
          </div>
        </div>

        {/* --- DEDICATED ELEMENT INSPECTION & CHECKER CARD --- */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-4 shadow-md border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                <Search className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                  <span>Pemeriksaan CP Terbaru Setiap Elemen — {selectedMapel}</span>
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    BSKAP 032/H/KR/2024
                  </span>
                </h4>
                <p className="text-xs text-slate-400">
                  Ditemukan <strong>{subjectElements.length} Elemen Resmi</strong> pada {selectedFase} untuk {selectedMapel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsElementInspectionOpen(!isElementInspectionOpen)}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
            >
              <span>{isElementInspectionOpen ? "Sembunyikan Elemen" : "Tampilkan Rincian Elemen"}</span>
              {isElementInspectionOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Filter Bar between All Elements or Specific Element */}
          {isElementInspectionOpen && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 flex items-center space-x-1 mr-1">
                  <Filter className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Mode Analisis:</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectSpecificElement("ALL")}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                    selectedElementFilter === "ALL"
                      ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  ✨ Gabungkan Seluruh Elemen ({subjectElements.length} Elemen)
                </button>

                {subjectElements.map((el) => (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => handleSelectSpecificElement(el.elemen)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                      selectedElementFilter === el.elemen
                        ? "bg-amber-500 text-slate-950 border-amber-400 shadow-sm"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                    }`}
                  >
                    📌 {el.elemen}
                  </button>
                ))}
              </div>

              {/* Elements Detail Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {subjectElements.length === 0 ? (
                  <div className="col-span-2 p-4 bg-slate-800/60 rounded-xl text-center text-slate-400 text-xs">
                    Teks elemen spesifik sedang disesuaikan dengan BSKAP terbaru untuk mata pelajaran ini. Anda tetap dapat menggunakan analisis otomatis di bawah.
                  </div>
                ) : (
                  subjectElements.map((item) => {
                    const isSelected = selectedElementFilter === item.elemen;
                    const isCopied = copiedElementId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border transition-all space-y-2 flex flex-col justify-between ${
                          isSelected
                            ? "bg-emerald-950/40 border-emerald-500/80 ring-1 ring-emerald-500/30"
                            : "bg-slate-800/80 border-slate-700/80 hover:border-slate-600"
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-emerald-400 flex items-center space-x-1.5">
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                              <span>Elemen: {item.elemen}</span>
                            </span>
                            <span className="bg-slate-700 text-slate-300 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                              {item.kelas}
                            </span>
                          </div>

                          <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                            {item.cpText}
                          </p>
                        </div>

                        <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                          <button
                            type="button"
                            onClick={() => handleCopyElementText(item.cpText, item.id)}
                            className="text-[11px] font-medium text-slate-400 hover:text-emerald-300 flex items-center space-x-1 transition-colors"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{isCopied ? "✓ Tersalin!" : "Salin Teks Elemen"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectSpecificElement(item.elemen)}
                            className={`text-xs font-bold px-3 py-1 rounded-lg border transition-all ${
                              isSelected
                                ? "bg-emerald-500 text-slate-950 border-emerald-400"
                                : "bg-slate-700 hover:bg-slate-600 text-slate-200 border-slate-600"
                            }`}
                          >
                            {isSelected ? "✓ Elemen Aktif" : "Gunakan Elemen Ini"}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* CP Text Editor Box */}
        <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-950 flex items-center space-x-1.5">
              <span>Teks Capaian Pembelajaran (CP yang Dianalisis AI) — {selectedMapel}</span>
            </span>
            <span className="text-[11px] text-emerald-700 italic font-medium">
              *Mode Aktif: {selectedElementFilter === "ALL" ? "Akumulasi Seluruh Elemen" : `Elemen: ${selectedElementFilter}`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Mata Pelajaran</label>
              <input
                type="text"
                value={selectedMapel}
                onChange={(e) => setSelectedMapel(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Cakupan Elemen</label>
              <input
                type="text"
                value={elemenText}
                onChange={(e) => setElemenText(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Kelas Target</label>
              <input
                type="text"
                value={selectedKelasTarget}
                onChange={(e) => setSelectedKelasTarget(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-amber-300 bg-amber-50 font-bold focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <textarea
            rows={6}
            value={cpText}
            onChange={(e) => setCpText(e.target.value)}
            placeholder="Teks Capaian Pembelajaran seluruh elemen akan otomatis terisi di sini..."
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed font-sans"
          />

          {/* Generate Button (Orange Special Gradient Button) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs text-emerald-800 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Memenuhi BSKAP No. 032/H/KR/2024 & 8 Dimensi Profil Lulusan</span>
            </div>

            <button
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 text-xs font-bold px-5 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Menganalisis CP Elemen untuk {selectedKelasTarget}...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950 fill-current" />
                  <span>1-Click Generate AI TP (Semester 1 & 2 - {selectedKelasTarget})</span>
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

      {/* Generated TP Results List with Semester Filter Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
              <span>Hasil Analisis TP ({selectedKelasTarget})</span>
            </h3>
            <p className="text-xs text-slate-500">
              Mencakup seluruh cakupan materi <strong>Semester 1 (Ganjil)</strong> dan <strong>Semester 2 (Genap)</strong> untuk <strong>{selectedKelasTarget}</strong>.
            </p>
          </div>

          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
            Terpilih: {tpList.filter((t) => t.selected).length} dari {tpList.length} TP Total
          </span>
        </div>

        {/* Semester Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-2 rounded-xl border border-slate-200">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSemesterFilter("ALL")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                semesterFilter === "ALL"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              Semua 1 Tahun ({tpList.length} TP)
            </button>
            <button
              onClick={() => setSemesterFilter(1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                semesterFilter === 1
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span>🗓️ Semester 1</span>
              <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.2 rounded-full font-extrabold">
                {countS1}
              </span>
            </button>
            <button
              onClick={() => setSemesterFilter(2)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                semesterFilter === 2
                  ? "bg-teal-700 text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span>🗓️ Semester 2</span>
              <span className="bg-teal-100 text-teal-900 text-[10px] px-1.5 py-0.2 rounded-full font-extrabold">
                {countS2}
              </span>
            </button>
          </div>

          <div className="text-xs text-slate-600 font-semibold">
            Target: <span className="text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">{selectedKelasTarget}</span> | Mapel: <strong className="text-slate-800">{selectedMapel}</strong>
          </div>
        </div>

        {/* TP Cards List grouped by BAB */}
        {displayedTpList.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
            <Sparkles className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs font-medium text-slate-600">
              {tpList.length === 0
                ? `Belum ada TP tergenerasi untuk ${selectedKelasTarget}. Klik "1-Click Generate AI TP" di atas.`
                : `Tidak ada TP untuk ${semesterFilter === 1 ? "Semester 1" : "Semester 2"}.`}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {(Object.entries(groupedByBab) as [string, TPItem[]][]).map(([babTitle, bTps]) => {
              const semGroup = bTps[0]?.semester || 1;
              const meetsMin4 = bTps.length >= 4;

              return (
                <div key={babTitle} className="bg-slate-50/80 rounded-2xl border border-slate-200 p-4.5 space-y-3.5 shadow-2xs">
                  {/* BAB Header Banner */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                        📖
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                          {babTitle}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">
                          Analisis Elemen CP & Bab Modul Pembelajaran {selectedMapel}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                        semGroup === 2 ? "bg-teal-100 text-teal-900 border-teal-300" : "bg-amber-100 text-amber-900 border-amber-300"
                      }`}>
                        🗓️ Semester {semGroup}
                      </span>

                      {/* Badge Minimal 4 TP */}
                      {meetsMin4 ? (
                        <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-bold px-3 py-1 rounded-lg flex items-center space-x-1">
                          <span>✓ Minimal 4 TP Terpenuhi</span>
                          <span className="bg-emerald-800 text-white text-[10px] px-1.5 py-0.2 rounded-md ml-1 font-extrabold">
                            {bTps.length} TP
                          </span>
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold px-3 py-1 rounded-lg flex items-center space-x-1">
                          <span>⚠️ {bTps.length}/4 TP (Disarankan minimal 4 TP per BAB)</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* TP Cards within this BAB */}
                  <div className="grid grid-cols-1 gap-3">
                    {bTps.map((tp) => {
                      const isSem2 = tp.semester === 2;
                      return (
                        <div
                          key={tp.id}
                          className={`rounded-xl border p-3.5 transition-all ${
                            tp.selected
                              ? isSem2
                                ? "bg-teal-50/70 border-teal-300 shadow-2xs"
                                : "bg-emerald-50/70 border-emerald-300 shadow-2xs"
                              : "bg-white border-slate-200 opacity-70"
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
                                  <span
                                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                                      isSem2 ? "bg-teal-800 text-white" : "bg-emerald-800 text-white"
                                    }`}
                                  >
                                    {tp.kode}
                                  </span>

                                  <span className="bg-amber-100/80 text-amber-900 border border-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-md">
                                    🏫 {tp.kelasTarget || selectedKelasTarget}
                                  </span>

                                  <span className="bg-slate-100 text-slate-800 border border-slate-200 text-[11px] font-medium px-2.5 py-0.5 rounded-md">
                                    Materi: {tp.lingkupMateri}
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
                                  {tp.dimensiProfil &&
                                    tp.dimensiProfil.map((dim) => (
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
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Manual Add / Edit TP Form */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <div className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>{editingTpId ? "Edit Tujuan Pembelajaran" : "Tambah Tujuan Pembelajaran Manual"}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Bab Pembelajaran</label>
              <input
                type="text"
                value={newTpBab}
                onChange={(e) => setNewTpBab(e.target.value)}
                placeholder="Contoh: BAB 1: Bilangan Cacah & Operasi Hitung"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Kode TP</label>
              <input
                type="text"
                value={newTpKode}
                onChange={(e) => setNewTpKode(e.target.value)}
                placeholder="Contoh: TP.1.1.1"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Semester Target</label>
              <select
                value={newTpSemester}
                onChange={(e) => setNewTpSemester(Number(e.target.value) as 1 | 2)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-semibold focus:ring-2 focus:ring-emerald-500"
              >
                <option value={1}>Semester 1 (Ganjil)</option>
                <option value={2}>Semester 2 (Genap)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Kelas Target</label>
              <input
                type="text"
                value={newTpKelas || selectedKelasTarget}
                onChange={(e) => setNewTpKelas(e.target.value)}
                placeholder="Contoh: Kelas 3 SD"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Lingkup Materi / Topik</label>
              <input
                type="text"
                value={newTpLingkup}
                onChange={(e) => setNewTpLingkup(e.target.value)}
                placeholder="Contoh: Operasi Penjumlahan & Pengurangan"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Alokasi Waktu (JP)</label>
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
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-700/20 flex items-center space-x-2 transition-all transform hover:scale-[1.01] cursor-pointer"
          >
            <span>Lanjut ke Langkah 2: Susun Alur Tujuan Pembelajaran (ATP)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
