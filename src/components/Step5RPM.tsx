import React, { useState, useEffect } from "react";
import { ATPItem, CPData, SchoolIdentity, RPMData, DimensiProfil } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, BookOpen, Download, Printer, ArrowRight, RefreshCw, CheckCircle2, ShieldCheck, Heart, Users, Brain, Lightbulb, Compass, UserCheck, Activity, MessageSquare, Edit3, Save, X } from "lucide-react";

interface Step5Props {
  atpList: ATPItem[];
  activeCP: CPData | null;
  identity: SchoolIdentity;
  initialKarakteristikMurid?: string;
  selectedDimensi?: DimensiProfil[];
  selectedPendekatan?: string[];
  selectedMetode?: string[];
  rpmCache?: Record<string, RPMData>;
  setRpmCache?: React.Dispatch<React.SetStateAction<Record<string, RPMData>>>;
  onProceedToKKTP?: () => void;
  onProceedToJurnal: () => void;
}

const ALL_DIMENSI_MAPPING: { name: DimensiProfil; icon: any; color: string }[] = [
  { name: "Keimanan dan ketakwaan", icon: Heart, color: "text-rose-600 bg-rose-50" },
  { name: "Kewargaan", icon: Users, color: "text-blue-600 bg-blue-50" },
  { name: "Penalaran kritis", icon: Brain, color: "text-indigo-600 bg-indigo-50" },
  { name: "Kreativitas", icon: Lightbulb, color: "text-amber-600 bg-amber-50" },
  { name: "Kolaborasi", icon: Compass, color: "text-emerald-600 bg-emerald-50" },
  { name: "Kemandirian", icon: UserCheck, color: "text-teal-600 bg-teal-50" },
  { name: "Kesehatan", icon: Activity, color: "text-purple-600 bg-purple-50" },
  { name: "Komunikasi", icon: MessageSquare, color: "text-cyan-600 bg-cyan-50" },
];

const formatValueAsString = (val: any): string => {
  if (val === null || val === undefined) return "";
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  if (Array.isArray(val)) {
    return val.map((v) => formatValueAsString(v)).join("\n");
  }
  if (typeof val === "object") {
    if (val.teknik || val.instrumen) {
      const parts: string[] = [];
      if (val.teknik) parts.push(`Teknik: ${formatValueAsString(val.teknik)}`);
      if (val.instrumen) parts.push(`Instrumen: ${formatValueAsString(val.instrumen)}`);
      return parts.join(" | ");
    }
    return Object.entries(val)
      .map(([k, v]) => `${k}: ${formatValueAsString(v)}`)
      .join(", ");
  }
  return String(val);
};

export const Step5RPM: React.FC<Step5Props> = ({
  atpList,
  activeCP,
  identity,
  initialKarakteristikMurid,
  selectedDimensi,
  selectedPendekatan,
  selectedMetode,
  rpmCache,
  setRpmCache,
  onProceedToKKTP,
  onProceedToJurnal,
}) => {
  const [selectedAtpIndex, setSelectedAtpIndex] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [jumlahPertemuan, setJumlahPertemuan] = useState<string>("2 Pertemuan (4 JP)");
  const [alokasiWaktuOption, setAlokasiWaktuOption] = useState<string>("4 x 35 Menit (4 JP)");
  const [karakteristikMurid, setKarakteristikMurid] = useState(
    initialKarakteristikMurid ||
      "Gaya belajar beragam (visual & kinestetik), berminat pada eksperimen langsung dan media interaktif."
  );

  useEffect(() => {
    if (initialKarakteristikMurid) {
      setKarakteristikMurid(initialKarakteristikMurid);
    }
  }, [initialKarakteristikMurid]);
  const [karakteristikMateri, setKarakteristikMateri] = useState(
    "Konseptual & eksploratif, membutuhkan pengamatan kontekstual lingkungan sekitar."
  );

  const activeAtp = atpList[selectedAtpIndex] || atpList[0];
  const activeAtpKey = activeAtp?.tpText || activeAtp?.id || "default-atp";

  const [rpmData, setRpmData] = useState<RPMData | null>(null);
  const [isEditingRpm, setIsEditingRpm] = useState(false);

  // Editable fields state
  const [editMapel, setEditMapel] = useState("");
  const [editKelasFase, setEditKelasFase] = useState("");
  const [editAlokasiWaktu, setEditAlokasiWaktu] = useState("");
  const [editCp, setEditCp] = useState("");
  const [editTp, setEditTp] = useState("");
  const [editMemahami, setEditMemahami] = useState("");
  const [editMengaplikasikan, setEditMengaplikasikan] = useState("");
  const [editMerefleksikan, setEditMerefleksikan] = useState("");
  const [editKemitraan, setEditKemitraan] = useState("");
  const [editLingkungan, setEditLingkungan] = useState("");
  const [editTeknologi, setEditTeknologi] = useState("");
  const [editPembukaanText, setEditPembukaanText] = useState("");
  const [editIntiText, setEditIntiText] = useState("");
  const [editPenutupText, setEditPenutupText] = useState("");
  const [editDiagnostik, setEditDiagnostik] = useState("");
  const [editFormatif, setEditFormatif] = useState("");
  const [editSumatif, setEditSumatif] = useState("");
  const [editRefleksiGuru, setEditRefleksiGuru] = useState("");
  const [editRefleksiMurid, setEditRefleksiMurid] = useState("");

  const startEditing = () => {
    if (!rpmData) return;
    setEditMapel(formatValueAsString(rpmData.identitas.mapel));
    setEditKelasFase(formatValueAsString(rpmData.identitas.kelasFase));
    setEditAlokasiWaktu(formatValueAsString(rpmData.identitas.alokasiWaktu));
    setEditCp(formatValueAsString(rpmData.identitas.cp));
    setEditTp(formatValueAsString(rpmData.identitas.tp));
    setEditMemahami(formatValueAsString(rpmData.pengalamanBelajarMendalam.memahami));
    setEditMengaplikasikan(formatValueAsString(rpmData.pengalamanBelajarMendalam.mengaplikasikan));
    setEditMerefleksikan(formatValueAsString(rpmData.pengalamanBelajarMendalam.merefleksikan));
    setEditKemitraan(formatValueAsString(rpmData.desainPembelajaran.kemitraanBelajar));
    setEditLingkungan(formatValueAsString(rpmData.desainPembelajaran.lingkunganBelajar));
    setEditTeknologi(formatValueAsString(rpmData.desainPembelajaran.pemanfaatanTeknologiDigital));
    setEditPembukaanText((rpmData.tahapanPembelajaran.pembukaan.langkah || []).map(formatValueAsString).join("\n"));
    setEditIntiText((rpmData.tahapanPembelajaran.inti.langkah || []).map(formatValueAsString).join("\n"));
    setEditPenutupText((rpmData.tahapanPembelajaran.penutup.langkah || []).map(formatValueAsString).join("\n"));
    setEditDiagnostik(formatValueAsString(rpmData.asesmen.diagnostik));
    setEditFormatif(formatValueAsString(rpmData.asesmen.formatif));
    setEditSumatif(formatValueAsString(rpmData.asesmen.sumatif));
    setEditRefleksiGuru(formatValueAsString(rpmData.refleksiGuruDanMurid.refleksiGuru));
    setEditRefleksiMurid(formatValueAsString(rpmData.refleksiGuruDanMurid.refleksiMurid));
    setIsEditingRpm(true);
  };

  const saveEditing = () => {
    if (!rpmData) return;
    const updated: RPMData = {
      ...rpmData,
      identitas: {
        ...rpmData.identitas,
        mapel: editMapel,
        kelasFase: editKelasFase,
        alokasiWaktu: editAlokasiWaktu,
        cp: editCp,
        tp: editTp,
      },
      pengalamanBelajarMendalam: {
        memahami: editMemahami,
        mengaplikasikan: editMengaplikasikan,
        merefleksikan: editMerefleksikan,
      },
      desainPembelajaran: {
        ...rpmData.desainPembelajaran,
        kemitraanBelajar: editKemitraan,
        lingkunganBelajar: editLingkungan,
        pemanfaatanTeknologiDigital: editTeknologi,
      },
      tahapanPembelajaran: {
        ...rpmData.tahapanPembelajaran,
        pembukaan: {
          ...rpmData.tahapanPembelajaran.pembukaan,
          langkah: editPembukaanText.split("\n").filter((l) => l.trim().length > 0),
        },
        inti: {
          ...rpmData.tahapanPembelajaran.inti,
          langkah: editIntiText.split("\n").filter((l) => l.trim().length > 0),
        },
        penutup: {
          ...rpmData.tahapanPembelajaran.penutup,
          langkah: editPenutupText.split("\n").filter((l) => l.trim().length > 0),
        },
      },
      asesmen: {
        diagnostik: editDiagnostik,
        formatif: editFormatif,
        sumatif: editSumatif,
      },
      refleksiGuruDanMurid: {
        refleksiGuru: editRefleksiGuru,
        refleksiMurid: editRefleksiMurid,
      },
    };

    setRpmData(updated);
    if (setRpmCache) {
      setRpmCache((prev) => ({
        ...prev,
        [activeAtpKey]: updated,
      }));
    }
    setIsEditingRpm(false);
  };

  // Generate full RPM using AI
  const handleGenerateRPM = async () => {
    setIsGenerating(true);

    const activeDimensiList = selectedDimensi && selectedDimensi.length > 0
      ? selectedDimensi
      : ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"];

    try {
      const res = await fetch("/api/generate-rpm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          satuanPendidikan: identity.satuanPendidikan,
          mapel: activeCP?.mapel || "Mata Pelajaran",
          kelasFase: `${activeCP?.kelas || "Kelas 4"} / ${activeCP?.fase || "Fase B"}`,
          alokasiWaktu: alokasiWaktuOption || activeAtp?.alokasiWaktu || "4 x 35 Menit",
          jumlahPertemuan,
          cpText: activeCP?.cpText || "",
          tpText: activeAtp?.tpText || "Tujuan Pembelajaran",
          karakteristikMurid,
          karakteristikMateri,
          dimensiProfilSelected: activeDimensiList,
          pendekatan: selectedPendekatan || [],
          metode: selectedMetode || [],
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setRpmData(json.data);
        if (setRpmCache) {
          setRpmCache((prev) => ({
            ...prev,
            [activeAtpKey]: json.data,
          }));
        }
      }
    } catch (err) {
      console.error(err);
      // Fallback structured RPM object
      const fallbackObj: RPMData = {
        identitas: {
          satuanPendidikan: identity.satuanPendidikan,
          mapel: activeCP?.mapel || "IPAS",
          kelasFase: `${activeCP?.kelas || "Kelas 4"} / ${activeCP?.fase || "Fase B"}`,
          alokasiWaktu: activeAtp?.alokasiWaktu || "4 x 35 Menit",
          cp: activeCP?.cpText || "Capaian Pembelajaran...",
          tp: activeAtp?.tpText || "Tujuan Pembelajaran...",
        },
        dimensiProfilLulusan: ALL_DIMENSI_MAPPING.map((d) => ({
          nama: d.name,
          catatan: `Menumbuhkan sikap ${d.name.toLowerCase()} selama aktivitas kelompok.`,
          aktif: true,
        })),
        identifikasiPembelajaran: {
          karakteristikMurid,
          karakteristikMateri,
        },
        pengalamanBelajarMendalam: {
          memahami: "Siswa mengamati video dan gambar nyata untuk menemukan konsep dasar.",
          mengaplikasikan: "Siswa secara berpasangan melakukan simulasi atau praktik langsung.",
          merefleksikan: "Siswa mendiskusikan apa yang dirasakan, dipelajari, dan dampaknya.",
        },
        desainPembelajaran: {
          praktikPedagogis: "Problem-Based Learning (PBL) berbasis diskusi interaktif.",
          kemitraanBelajar: "Diskusi kelompok sebaya (peer learning) dan umpan balik silang.",
          lingkunganBelajar: "Ruang kelas fleksibel yang mendukung ruang gerak kelompok.",
          pemanfaatanTeknologiDigital: "Penggunaan LCD projector, kuis interaktif digital, & video.",
        },
        tahapanPembelajaran: {
          pembukaan: {
            langkah: [
              "Guru menyapa dan berdoa bersama siswa dengan khidmat.",
              "Apersepsi dan pertanyaan pemantik mendalam.",
              "Menyampaikan tujuan pembelajaran dan manfaatnya."
            ],
            labelPrinsipMendalam: "Pengondisian Berkesadaran (Mindful Learning) & Motivasi",
          },
          inti: {
            langkah: [
              "=== PERTEMUAN 1 (Sesi 1 / Hari Ke-1) - Fokus: Orientasi & Eksplorasi Konsep Awal ===",
              "🚀 [KEGIATAN AWAL / PENDAHULUAN SESI 1]",
              "1. Salam, Doa & Pengondisian: Guru menyapa, memandu doa berkesadaran (Mindful Learning), dan mengecek kesiapan belajar murid.",
              "2. Apersepsi & Pertanyaan Pemantik: Guru menyajikan stimulasi objek nyata/video dan mengajukan pertanyaan pemantik awal.",
              "3. Penyampaian Tujuan Sesi 1: Guru menjelaskan tujuan pembelajaran yang akan dicapai pada Pertemuan 1.",
              "💡 [KEGIATAN INTI SESI 1]",
              "4. Orientasi Masalah & Diskusi Kelompok: Guru memfasilitasi pembentukan kelompok berdiferensiasi dan membagikan LPD.",
              "5. Eksplorasi Hands-On & Pengumpulan Data: Murid secara aktif melakukan penyelidikan langsung dan mencatat temuan pada LPD.",
              "6. Analisis Kritis & Penarikan Kesimpulan Awal: Murid berdiskusi mengolah data hasil pengamatan kelompok.",
              "🏁 [KEGIATAN PENUTUP SESI 1]",
              "7. Refleksi & Kesimpulan Sesi 1: Guru dan murid mendiskusikan temuan awal serta menyimpulkan konsep dasar Sesi 1.",
              "8. Umpan Balik & Doa Penutup Sesi 1: Guru memberikan apresiasi, menyampaikan pengantar Sesi 2, lalu berdoa dan salam.",

              "=== PERTEMUAN 2 (Sesi 2 / Hari Ke-2) - Fokus: Diskusi Kolaboratif & Konstruksi Hasil Karya ===",
              "🚀 [KEGIATAN AWAL / PENDAHULUAN SESI 2]",
              "1. Salam, Doa & Pengondisian: Guru membuka Pertemuan 2 dengan ramah dan memimpin doa berkesadaran.",
              "2. Review & Keterkaitan Sesi 1: Guru mengajak murid me-review pemahaman Sesi 1 dan mengaitkan dengan tantangan Sesi 2.",
              "💡 [KEGIATAN INTI SESI 2]",
              "3. Pendalaman & Konstruksi Produk Karya: Guru mendampingi murid merancang produk presentasi (poster/infografis/model).",
              "4. Gallery Walk & Unjuk Kerja: Tiap kelompok mempresentasikan hasil karya dan memberikan umpan balik sejawat.",
              "5. Penguatan & Klarifikasi Guru: Guru memberikan klarifikasi, meluruskan miskonsepsi, dan memberikan penguatan konsep.",
              "🏁 [KEGIATAN PENUTUP SESI 2]",
              "6. Refleksi & Evaluasi Sesi 2: Murid melakukan refleksi diri/kelompok dan mengerjakan kuis formatif singkat.",
              "7. Apresiasi & Doa Penutup Sesi 2: Guru memberikan apresiasi atas kerja sama murid dan memandu doa penutup."
            ],
            labelPrinsipMendalam: "Konstruksi Pemahaman & Aplikasi Nyata (Deep Learning)",
          },
          penutup: {
            langkah: [
              "Refleksi bersama tentang pesan moral dan pembelajaran hari ini.",
              "Asesmen formatif singkat / kuis umpan balik.",
              "Doa penutup dan salam."
            ],
            labelPrinsipMendalam: "Refleksi & Konsolidasi Makna Berkelanjutan",
          },
        },
        asesmen: {
          diagnostik: "Pertanyaan pemantik kognitif dan tes kesiapan awal.",
          formatif: "Lembar observasi sikap kelompok dan performa diskusi.",
          sumatif: "Tes tertulis pemahaman konsep / unjuk kerja karya.",
        },
        refleksiGuruDanMurid: {
          refleksiGuru: "Apakah seluruh siswa aktif berpartisipasi? Bagian mana yang membutuhkan pendampingan ekstra?",
          refleksiMurid: "Bagian pembelajaran mana yang paling menarik hari ini? Apakah saya sudah bisa bekerja sama dengan baik?",
        },
      };

      setRpmData(fallbackObj);
      if (setRpmCache) {
        setRpmCache((prev) => ({
          ...prev,
          [activeAtpKey]: fallbackObj,
        }));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    // If cached RPM exists, restore it directly without generating again!
    if (rpmCache && rpmCache[activeAtpKey]) {
      setRpmData(rpmCache[activeAtpKey]);
    } else if (activeAtp) {
      handleGenerateRPM();
    }
  }, [selectedAtpIndex, activeAtpKey]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 5: Rencana Pembelajaran Mendalam (RPM)</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Modul Smart RPM (Deep Learning) Full Format</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Menghasilkan dokumen Rencana Pembelajaran Mendalam lengkap dengan 8 Dimensi Profil Lulusan, Pengalaman Belajar (Understanding, Applying, Reflecting), Desain Pedagogis, dan Label Prinsip Pembelajaran Mendalam.
          </p>
        </div>

        <button
          onClick={handleGenerateRPM}
          disabled={isGenerating}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl border border-amber-400/40 shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all disabled:opacity-50 transform active:scale-95"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> : <Sparkles className="w-4 h-4 fill-current text-slate-950" />}
          <span>Generate Modul RPM Full (AI)</span>
        </button>
      </div>

      {/* Control Bar & Context Setup */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 border-b border-slate-100 pb-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Pilih Tujuan Pembelajaran (TP) Acuan:
            </label>
            <select
              value={selectedAtpIndex}
              onChange={(e) => setSelectedAtpIndex(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 font-medium text-slate-900 focus:ring-2 focus:ring-amber-500"
            >
              {atpList.map((atp, idx) => (
                <option key={atp.id || idx} value={idx}>
                  {atp.tpKode ? `[${atp.tpKode}] ` : `[TP ${idx + 1}] `}{atp.tpText} {atp.materiTopik ? `— (Topik: ${atp.materiTopik})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Skenario / Jumlah Pertemuan:
            </label>
            <select
              value={jumlahPertemuan}
              onChange={(e) => setJumlahPertemuan(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-amber-300 bg-amber-50/50 font-semibold text-amber-950 focus:ring-2 focus:ring-amber-500"
            >
              <option value="1 Pertemuan (2 JP)">1 Pertemuan (2 JP)</option>
              <option value="2 Pertemuan (4 JP)">2 Pertemuan (4 JP - 2 Hari)</option>
              <option value="3 Pertemuan (6 JP)">3 Pertemuan (6 JP - 3 Hari)</option>
              <option value="4 Pertemuan (8 JP)">4 Pertemuan (8 JP - 4 Hari)</option>
            </select>
            <p className="text-[10px] text-slate-500 mt-1 italic">
              💡 Pertemuan 1, Pertemuan 2, dst. dapat dilaksanakan pada hari/tatap muka berikutnya.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Alokasi Waktu Pembelajaran:
            </label>
            <select
              value={alokasiWaktuOption}
              onChange={(e) => setAlokasiWaktuOption(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-amber-300 bg-amber-50/50 font-semibold text-amber-950 focus:ring-2 focus:ring-amber-500"
            >
              <option value="2 x 35 Menit (2 JP - SD)">2 x 35 Menit (2 JP - SD)</option>
              <option value="4 x 35 Menit (4 JP - SD)">4 x 35 Menit (4 JP - SD)</option>
              <option value="6 x 35 Menit (6 JP - SD)">6 x 35 Menit (6 JP - SD)</option>
              <option value="8 x 35 Menit (8 JP - SD)">8 x 35 Menit (8 JP - SD)</option>
              <option value="2 x 40 Menit (2 JP - SMP)">2 x 40 Menit (2 JP - SMP)</option>
              <option value="4 x 40 Menit (4 JP - SMP)">4 x 40 Menit (4 JP - SMP)</option>
              <option value="2 x 45 Menit (2 JP - SMA)">2 x 45 Menit (2 JP - SMA)</option>
              <option value="4 x 45 Menit (4 JP - SMA)">4 x 45 Menit (4 JP - SMA)</option>
              <option value="3 x 35 Menit">3 x 35 Menit</option>
              <option value="3 x 40 Menit">3 x 40 Menit</option>
              <option value="3 x 45 Menit">3 x 45 Menit</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Karakteristik Murid
            </label>
            <input
              type="text"
              value={karakteristikMurid}
              onChange={(e) => setKarakteristikMurid(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Karakteristik Materi
            </label>
            <input
              type="text"
              value={karakteristikMateri}
              onChange={(e) => setKarakteristikMateri(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <div>
            {!isEditingRpm ? (
              <button
                onClick={startEditing}
                disabled={!rpmData}
                className="bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs px-4 py-2 rounded-xl border border-amber-900/30 flex items-center space-x-1.5 transition-all shadow-xs disabled:opacity-50"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Hasil AI (Custom Manual)</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={saveEditing}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all shadow-md"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Hasil Edit</span>
                </button>
                <button
                  onClick={() => setIsEditingRpm(false)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs px-3 py-2 rounded-xl flex items-center space-x-1 transition-all"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportToWord("rpm-official-document", `RPM_${activeAtp?.tpKode || "Modul"}.doc`)}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Modul Word (.doc)</span>
            </button>

            <button
              onClick={() => printDocument("rpm-official-document")}
              className="bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-300 text-xs font-semibold px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {isEditingRpm && (
          <div className="bg-amber-50 border border-amber-300 p-3.5 rounded-xl text-xs text-amber-950 font-medium flex items-center space-x-2">
            <Edit3 className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Mode Edit Aktif:</strong> Anda sedang mengubah isi Modul RPM secara manual. Silakan edit kolom-kolom di bawah, kemudian klik <strong>"Simpan Hasil Edit"</strong> di atas.
            </span>
          </div>
        )}

        {/* Printable Official RPM Document */}
        <div id="rpm-official-document" className="bg-white p-6 font-sans text-slate-900 space-y-6">
          {/* Header Kop */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <h2 className="text-lg font-bold uppercase tracking-wider text-slate-900">
              MODUL RENCANA PEMBELAJARAN MENDALAM (RPM)
            </h2>
            <h3 className="text-sm font-semibold text-slate-800">
              KURIKULUM MERDEKA {identity.tahunPelajaran.toUpperCase()}
            </h3>
            <p className="text-xs font-bold text-slate-700">{identity.satuanPendidikan}</p>
          </div>

          {rpmData && (
            <div className="space-y-6 text-xs leading-relaxed">
              {/* 1. Identitas Pembelajaran */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  1. Identitas Pembelajaran
                </h4>
                <table className="w-full text-xs border border-slate-900 border-collapse">
                  <tbody>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44">Satuan Pendidikan</td>
                      <td className="border border-slate-900 p-2">{identity.satuanPendidikan}</td>
                      <td className="border border-slate-900 p-2 font-bold w-36">Kelas / Fase</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <input
                            type="text"
                            value={editKelasFase}
                            onChange={(e) => setEditKelasFase(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.identitas.kelasFase
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Mata Pelajaran</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <input
                            type="text"
                            value={editMapel}
                            onChange={(e) => setEditMapel(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.identitas.mapel
                        )}
                      </td>
                      <td className="border border-slate-900 p-2 font-bold">Alokasi Waktu</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <select
                            value={editAlokasiWaktu}
                            onChange={(e) => setEditAlokasiWaktu(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium text-xs text-slate-900"
                          >
                            <option value="2 x 35 Menit (2 JP - SD)">2 x 35 Menit (2 JP - SD)</option>
                            <option value="4 x 35 Menit (4 JP - SD)">4 x 35 Menit (4 JP - SD)</option>
                            <option value="6 x 35 Menit (6 JP - SD)">6 x 35 Menit (6 JP - SD)</option>
                            <option value="8 x 35 Menit (8 JP - SD)">8 x 35 Menit (8 JP - SD)</option>
                            <option value="2 x 40 Menit (2 JP - SMP)">2 x 40 Menit (2 JP - SMP)</option>
                            <option value="4 x 40 Menit (4 JP - SMP)">4 x 40 Menit (4 JP - SMP)</option>
                            <option value="2 x 45 Menit (2 JP - SMA)">2 x 45 Menit (2 JP - SMA)</option>
                            <option value="4 x 45 Menit (4 JP - SMA)">4 x 45 Menit (4 JP - SMA)</option>
                            <option value="3 x 35 Menit">3 x 35 Menit</option>
                            <option value="3 x 40 Menit">3 x 40 Menit</option>
                            <option value="3 x 45 Menit">3 x 45 Menit</option>
                          </select>
                        ) : (
                          rpmData.identitas.alokasiWaktu
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Capaian Pembelajaran (CP)</td>
                      <td colSpan={3} className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editCp}
                            onChange={(e) => setEditCp(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.identitas.cp
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Tujuan Pembelajaran (TP)</td>
                      <td colSpan={3} className="border border-slate-900 p-2 font-bold text-blue-900">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editTp}
                            onChange={(e) => setEditTp(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-bold text-blue-900"
                          />
                        ) : (
                          rpmData.identitas.tp
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Dimensi Profil Lulusan (Pilihan Guru)</td>
                      <td colSpan={3} className="border border-slate-900 p-2">
                        <div className="flex flex-wrap gap-1.5">
                          {selectedDimensi && selectedDimensi.length > 0
                            ? selectedDimensi.map((d) => (
                                <span key={d} className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                                  ✓ {d}
                                </span>
                              ))
                            : ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"].map((d) => (
                                <span key={d} className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-800 border border-slate-300">
                                  ✓ {d}
                                </span>
                              ))}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 2. Pengalaman Belajar Mendalam */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  2. Pengalaman Belajar Mendalam (Deep Learning Steps)
                </h4>
                <table className="w-full text-xs border border-slate-900 border-collapse">
                  <tbody>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44 bg-amber-50/80">Memahami (Understanding)</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editMemahami}
                            onChange={(e) => setEditMemahami(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.pengalamanBelajarMendalam.memahami)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44 bg-amber-50/80">Mengaplikasikan (Applying)</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editMengaplikasikan}
                            onChange={(e) => setEditMengaplikasikan(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.pengalamanBelajarMendalam.mengaplikasikan)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44 bg-amber-50/80">Merefleksikan (Reflecting)</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editMerefleksikan}
                            onChange={(e) => setEditMerefleksikan(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.pengalamanBelajarMendalam.merefleksikan)
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 3. Desain Pembelajaran */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  3. Desain Pembelajaran
                </h4>
                <table className="w-full text-xs border border-slate-900 border-collapse">
                  <tbody>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44" rowSpan={2}>
                        Praktik Pedagogis
                      </td>
                      <td className="border border-slate-900 p-2 font-bold w-36 bg-slate-50">Kemitraan Belajar</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editKemitraan}
                            onChange={(e) => setEditKemitraan(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.desainPembelajaran.kemitraanBelajar || "Diskusi kelompok sebaya (peer learning) dan umpan balik antar kelompok."
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold bg-slate-50">Lingkungan Belajar</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editLingkungan}
                            onChange={(e) => setEditLingkungan(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.desainPembelajaran.lingkunganBelajar || "Ruang kelas fleksibel dan kondusif yang mendukung interaksi aktif."
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2} className="border border-slate-900 p-2 font-bold">Pemanfaatan Teknologi Digital</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editTeknologi}
                            onChange={(e) => setEditTeknologi(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          rpmData.desainPembelajaran.pemanfaatanTeknologiDigital || "Penggunaan media presentasi visual, video edukasi, dan kuis interaktif digital."
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 4. Tahapan Pembelajaran */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  4. Tahapan Pembelajaran
                </h4>
                
                {/* Pembukaan */}
                <div className="border border-slate-900 p-3 space-y-1">
                  <div className="font-bold text-xs underline text-amber-900">
                    A. Pembukaan — [{rpmData.tahapanPembelajaran.pembukaan.labelPrinsipMendalam}]
                  </div>
                  {isEditingRpm ? (
                    <div className="space-y-1 pt-1">
                      <label className="text-[10px] text-slate-500 font-semibold">Tuliskan langkah-langkah aktivitas (1 baris = 1 aktivitas):</label>
                      <textarea
                        rows={3}
                        value={editPembukaanText}
                        onChange={(e) => setEditPembukaanText(e.target.value)}
                        className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium text-xs"
                      />
                    </div>
                  ) : (
                    <ul className="list-disc pl-5 space-y-1">
                      {rpmData.tahapanPembelajaran.pembukaan.langkah.map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Inti */}
                <div className="border border-slate-900 p-3 space-y-1">
                  <div className="font-bold text-xs underline text-amber-900">
                    B. Kegiatan Inti — [{rpmData.tahapanPembelajaran.inti.labelPrinsipMendalam}]
                  </div>
                  {isEditingRpm ? (
                    <div className="space-y-1 pt-1">
                      <label className="text-[10px] text-slate-500 font-semibold">Tuliskan langkah-langkah aktivitas (1 baris = 1 aktivitas):</label>
                      <textarea
                        rows={5}
                        value={editIntiText}
                        onChange={(e) => setEditIntiText(e.target.value)}
                        className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium text-xs"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2 pt-1">
                      {rpmData.tahapanPembelajaran.inti.langkah.map((l, i) => {
                        const trimmed = String(l).trim();
                        if (!trimmed) return null;
                        
                        const isMainHeader = /^===|^pertemuan/i.test(trimmed);
                        if (isMainHeader) {
                          const cleanTitle = trimmed.replace(/^(=+|-+)\s*|\s*(=+|-+)$/g, "");
                          
                          // Parse header if it contains "- Fokus:"
                          const focusMatch = cleanTitle.match(/(.*?)(?:-\s*Fokus:\s*|\s*Fokus:\s*)(.*)/i);
                          let mainTitle = cleanTitle;
                          let focusText = "";
                          if (focusMatch) {
                            mainTitle = focusMatch[1].trim();
                            focusText = focusMatch[2].trim();
                          }

                          return (
                            <div key={i} className="mt-5 mb-2 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 border-l-4 border-amber-600 border border-amber-200/90 p-2.5 rounded-r-xl shadow-2xs space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  <span className="text-amber-700 text-sm">📅</span>
                                  <span className="font-extrabold text-xs text-amber-950 uppercase tracking-wide">
                                    {mainTitle}
                                  </span>
                                </div>
                                {focusText && (
                                  <span className="bg-amber-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-2xs">
                                    🎯 Fokus: {focusText}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        }

                        // Sub-header check (Kegiatan Awal, Kegiatan Inti, Kegiatan Penutup, or emoji headers)
                        const isSubHeader = /^🚀|^💡|^🏁|^\[KEGIATAN|^---/i.test(trimmed) || /KEGIATAN AWAL|KEGIATAN INTI|KEGIATAN PENUTUP|PENDAHULUAN SESI/i.test(trimmed);
                        if (isSubHeader) {
                          const isAwal = /AWAL|PENDAHULUAN|🚀/i.test(trimmed);
                          const isPenutup = /PENUTUP|REFLEKSI|🏁/i.test(trimmed);
                          
                          let badgeClass = "bg-amber-100/80 text-amber-950 border-amber-300";
                          if (isAwal) badgeClass = "bg-sky-100/90 text-sky-950 border-sky-300";
                          if (isPenutup) badgeClass = "bg-emerald-100/90 text-emerald-950 border-emerald-300";

                          return (
                            <div key={i} className={`mt-3 mb-1 px-2.5 py-1 rounded-md border font-extrabold text-[11px] flex items-center space-x-1.5 ${badgeClass}`}>
                              <span>{trimmed}</span>
                            </div>
                          );
                        }

                        // Numbered steps
                        const numMatch = trimmed.match(/^(\d+\.|Langkah \d+:?)(.*)/i);
                        if (numMatch) {
                          return (
                            <div key={i} className="pl-2 py-0.5 text-xs text-slate-900 leading-relaxed flex items-start space-x-2">
                              <span className="bg-amber-600/10 text-amber-800 border border-amber-300 font-extrabold text-[10px] px-1.5 py-0.5 rounded shrink-0">
                                {numMatch[1]}
                              </span>
                              <span className="font-medium text-slate-900 leading-snug">{numMatch[2].trim()}</span>
                            </div>
                          );
                        }

                        return (
                          <div key={i} className="pl-3 text-xs text-slate-900 leading-relaxed flex items-start space-x-2">
                            <span className="text-amber-700 font-bold shrink-0">•</span>
                            <span className="font-normal">{trimmed}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Penutup / Refleksi */}
                <div className="border border-slate-900 p-3 space-y-1">
                  <div className="font-bold text-xs underline text-amber-900">
                    C. Penutup & Refleksi — [{rpmData.tahapanPembelajaran.penutup.labelPrinsipMendalam}]
                  </div>
                  {isEditingRpm ? (
                    <div className="space-y-1 pt-1">
                      <label className="text-[10px] text-slate-500 font-semibold">Tuliskan langkah-langkah aktivitas (1 baris = 1 aktivitas):</label>
                      <textarea
                        rows={3}
                        value={editPenutupText}
                        onChange={(e) => setEditPenutupText(e.target.value)}
                        className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium text-xs"
                      />
                    </div>
                  ) : (
                    <ul className="list-disc pl-5 space-y-1">
                      {rpmData.tahapanPembelajaran.penutup.langkah.map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* 5. Asesmen Pembelajaran */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  5. Asesmen Pembelajaran
                </h4>
                <table className="w-full text-xs border border-slate-900 border-collapse">
                  <tbody>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44">Asesmen Diagnostik</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editDiagnostik}
                            onChange={(e) => setEditDiagnostik(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.asesmen.diagnostik)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Asesmen Formatif</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editFormatif}
                            onChange={(e) => setEditFormatif(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.asesmen.formatif)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Asesmen Sumatif</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editSumatif}
                            onChange={(e) => setEditSumatif(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.asesmen.sumatif)
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 6. Refleksi Guru dan Murid */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm bg-slate-100 p-2 border-l-4 border-amber-600 uppercase">
                  6. Refleksi Guru dan Murid
                </h4>
                <table className="w-full text-xs border border-slate-900 border-collapse">
                  <tbody>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold w-44">Refleksi Guru</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editRefleksiGuru}
                            onChange={(e) => setEditRefleksiGuru(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.refleksiGuruDanMurid.refleksiGuru)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Refleksi Murid</td>
                      <td className="border border-slate-900 p-2">
                        {isEditingRpm ? (
                          <textarea
                            rows={2}
                            value={editRefleksiMurid}
                            onChange={(e) => setEditRefleksiMurid(e.target.value)}
                            className="w-full p-1 border border-amber-500 rounded bg-amber-50 font-medium"
                          />
                        ) : (
                          formatValueAsString(rpmData.refleksiGuruDanMurid.refleksiMurid)
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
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

        {/* Navigation Buttons: Proceed to KKTP or Jurnal */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {onProceedToKKTP && (
            <button
              onClick={onProceedToKKTP}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md flex items-center space-x-2 transition-all transform hover:scale-[1.01]"
            >
              <span>Lanjut ke Rubrik KKTP (Langkah 4)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onProceedToJurnal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 transition-all transform hover:scale-[1.01]"
          >
            <span>Lanjut ke Langkah 6: 📖 Jurnal Harian Mengajar Guru</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
