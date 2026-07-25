import React, { useState } from "react";
import { SchoolIdentity, CPData, TPItem, ATPItem, DimensiProfil } from "../types";
import {
  Zap,
  BookOpen,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  UserCheck,
  GraduationCap,
  Award,
  Compass,
  Layers,
  Lightbulb,
} from "lucide-react";

export interface QuickData {
  mapel: string;
  kelasFase: string;
  alokasiWaktu: string;
  karakteristikMurid: string;
  manualTPs: { id: string; kode: string; semester: 1 | 2; text: string; materi: string }[];
  selectedDimensi: DimensiProfil[];
  selectedPendekatan: string[];
  selectedMetode: string[];
}

interface QuickTPShortcutProps {
  identity: SchoolIdentity;
  initialData?: QuickData;
  onGenerateQuickRPM: (data: {
    mapel: string;
    kelasFase: string;
    alokasiWaktu: string;
    karakteristikMurid: string;
    tpList: TPItem[];
    pendekatan?: string[];
    metode?: string[];
    manualTPsRaw?: { id: string; kode: string; semester: 1 | 2; text: string; materi: string }[];
    selectedDimensi?: DimensiProfil[];
  }) => void;
  onGoToMenu1: () => void;
}

const ALL_DIMENSI_PROFIL: { key: DimensiProfil; label: string; desc: string }[] = [
  { key: "Penalaran kritis", label: "Penalaran Kritis", desc: "Memproses informasi, menganalisis, & mengevaluasi penalaran" },
  { key: "Kreativitas", label: "Kreativitas", desc: "Menghasilkan gagasan & karya orisinal" },
  { key: "Kolaborasi", label: "Kolaborasi", desc: "Bekerja sama, peduli, & berbagi dalam kelompok" },
  { key: "Kemandirian", label: "Kemandirian", desc: "Kesadaran akan diri & situasi yang dihadapi" },
  { key: "Keimanan dan ketakwaan", label: "Keimanan & Ketakwaan", desc: "Berakhlak mulia & beriman kepada Tuhan YME" },
  { key: "Kewargaan", label: "Kewargaan / Kebinekaan", desc: "Mengenal & menghargai budaya serta kewarganegaraan" },
  { key: "Komunikasi", label: "Komunikasi", desc: "Menyampaikan gagasan & berinteraksi secara efektif" },
  { key: "Kesehatan", label: "Kesehatan Raga & Jiwa", desc: "Menjaga kebugaran & kesejahteraan jasmani rohani" },
];

const ALL_PENDEKATAN: { key: string; label: string; desc: string }[] = [
  {
    key: "Pembelajaran Mendalam (Deep Learning)",
    label: "Pembelajaran Mendalam (Deep Learning)",
    desc: "Memahami esensi materi, berpikir kritis-reflektif, & koneksi bermakna antar konsep",
  },
  {
    key: "Pendekatan Kontekstual (CTL)",
    label: "Kontekstual (CTL)",
    desc: "Mengkaitkan materi pembelajaran dengan situasi dunia nyata & pengalaman siswa",
  },
  {
    key: "Pembelajaran Berdiferensiasi",
    label: "Pembelajaran Berdiferensiasi",
    desc: "Penyesuaian diferensiasi konten, proses, dan produk sesuai kesiapan & minat murid",
  },
  {
    key: "Teaching at the Right Level (TaRL)",
    label: "TaRL (Teaching at the Right Level)",
    desc: "Pembelajaran disesuaikan dengan tingkat capaian kemampuan aktual siswa",
  },
  {
    key: "Konstruktivisme",
    label: "Konstruktivisme",
    desc: "Siswa aktif membangun sendiri pengetahuannya melalui eksplorasi & pengalaman",
  },
  {
    key: "STEM / STEAM",
    label: "STEM / STEAM",
    desc: "Integrasi Sains, Teknologi, Rekayasa, Seni, dan Matematika",
  },
  {
    key: "Culturally Responsive Teaching (CRT)",
    label: "Culturally Responsive Teaching (CRT)",
    desc: "Mengkaitkan pembelajaran dengan latar belakang budaya & kearifan lokal murid",
  },
];

const ALL_METODE: { key: string; label: string; desc: string }[] = [
  {
    key: "Diskusi Kelompok & Presentasi",
    label: "Diskusi Kelompok & Presentasi",
    desc: "Interaksi antar siswa untuk bertukar pikiran, kolaborasi, & keberanian tampil",
  },
  {
    key: "Eksperimen / Praktikum Konkret",
    label: "Eksperimen & Praktikum Konkret",
    desc: "Pengamatan langsung dan manipulasi alat/media belajar konkret",
  },
  {
    key: "Tanya Jawab Interaktif & Refleksi",
    label: "Tanya Jawab & Refleksi",
    desc: "Memicu rasa ingin tahu, refleksi pemahaman, dan asesmen formatif lisan",
  },
  {
    key: "Demonstrasi & Pemodelan Guru",
    label: "Demonstrasi & Pemodelan",
    desc: "Guru memperagakan konsep/keterampilan sebelum siswa mempraktikkannya",
  },
  {
    key: "Pembelajaran Berbasis Proyek (PBL)",
    label: "Project-Based Learning (PBL)",
    desc: "Siswa menghasilkan produk/karya nyata dalam jangka waktu pembelajaran",
  },
  {
    key: "Pembelajaran Berbasis Masalah (PBL)",
    label: "Problem-Based Learning",
    desc: "Orientasi pemecahan masalah nyata untuk mengasah penalaran kritis",
  },
  {
    key: "Permainan Edukatif (Game-Based)",
    label: "Game-Based Learning",
    desc: "Permainan interaktif, kuis tim, atau kompetisi positif yang menyenangkan",
  },
  {
    key: "Simulasi & Bermain Peran (Role Play)",
    label: "Simulasi & Bermain Peran",
    desc: "Memeragakan skenario situasi nyata dalam interaksi belajar",
  },
  {
    key: "Studi Kasus & Penugasan Terpandu",
    label: "Studi Kasus & Penugasan",
    desc: "Menganalisis contoh kasus konkret dan menyusun kesimpulan mandiri",
  },
];

// Helper function to auto-recommend Dimensi Profil Lulusan based on TP text content
const autoRecommendDimensiFromTPs = (
  tps: { text: string; materi?: string }[]
): DimensiProfil[] => {
  if (!tps || tps.length === 0) {
    return ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"];
  }

  const combinedText = tps
    .map((t) => `${t.text} ${t.materi || ""}`)
    .join(" ")
    .toLowerCase();

  const matched: DimensiProfil[] = [];

  if (
    /menganalisis|membandingkan|mengevaluasi|memecahkan|mengidentifikasi|menghitung|bernalar|menemukan|membuktikan|menyimpulkan|pikir|pola|alasan|logika|mengklasifikasi/.test(
      combinedText
    )
  ) {
    matched.push("Penalaran kritis");
  }

  if (
    /merancang|membuat|menciptakan|memproduksi|menggambar|karya|gagasan|mengeksplorasi|variasi|inovasi|seni|kreasi|menulis|cerita|mendesain/.test(
      combinedText
    )
  ) {
    matched.push("Kreativitas");
  }

  if (
    /kelompok|tim|bekerja sama|diskusi|gotong royong|berbagi|kolaborasi|bersama|pasangan|sosial|kelompok/.test(
      combinedText
    )
  ) {
    matched.push("Kolaborasi");
  }

  if (
    /mandiri|mengatur|refleksi|kesadaran|tanggung jawab|sendiri|disiplin|inisiatif|mengelola/.test(
      combinedText
    )
  ) {
    matched.push("Kemandirian");
  }

  if (
    /iman|takwa|tuhan|doa|ibadah|akhlak|moral|bersyukur|sopan|santun|agama/.test(
      combinedText
    )
  ) {
    matched.push("Keimanan dan ketakwaan");
  }

  if (
    /budaya|kebinekaan|tradisi|daerah|nasional|pancasila|indonesia|warga|masyarakat|toleransi|keberagaman/.test(
      combinedText
    )
  ) {
    matched.push("Kewargaan");
  }

  if (
    /menceritakan|menyajikan|menyampaikan|membaca|menulis|diskusi|bicara|presentasi|bahasa|ungkapan|dialog|komunikasi|naskah/.test(
      combinedText
    )
  ) {
    matched.push("Komunikasi");
  }

  if (
    /kebugaran|tubuh|gerak|jasmani|kesehatan|makanan|olahraga|fisik|kinesiologi|gizi/.test(
      combinedText
    )
  ) {
    matched.push("Kesehatan");
  }

  if (matched.length === 0) {
    return ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"];
  }

  return matched;
};

// Helper function to auto-recommend Pendekatan Pembelajaran based on TP text
const autoRecommendPendekatanFromTPs = (
  tps: { text: string; materi?: string }[]
): string[] => {
  if (!tps || tps.length === 0) {
    return ["Pembelajaran Mendalam (Deep Learning)", "Pembelajaran Berdiferensiasi"];
  }

  const text = tps.map((t) => `${t.text} ${t.materi || ""}`).join(" ").toLowerCase();
  const matched: string[] = [
    "Pembelajaran Mendalam (Deep Learning)",
    "Pembelajaran Berdiferensiasi",
  ];

  if (/kontekstual|nyata|lingkungan|sekitar|sehari|pengamatan|alam|lokal|masyarakat/.test(text)) {
    matched.push("Pendekatan Kontekstual (CTL)");
  }
  if (/proyek|produk|karya|rancang|desain|teknologi|sains|eksperimen|matematika/.test(text)) {
    matched.push("STEM / STEAM");
  }
  if (/budaya|tradisi|daerah|kearifan|adat|pancasila|sosial/.test(text)) {
    matched.push("Culturally Responsive Teaching (CRT)");
  }
  if (/kesiapan|kelompok|damping|bimbingan|level|tingkat|kemampuan/.test(text)) {
    matched.push("Teaching at the Right Level (TaRL)");
  }
  if (/konstruksi|membangun|gagasan|eksplorasi|mandiri/.test(text)) {
    matched.push("Konstruktivisme");
  }

  return Array.from(new Set(matched));
};

// Helper function to auto-recommend Metode Pembelajaran based on TP text
const autoRecommendMetodeFromTPs = (
  tps: { text: string; materi?: string }[]
): string[] => {
  if (!tps || tps.length === 0) {
    return [
      "Diskusi Kelompok & Presentasi",
      "Eksperimen / Praktikum Konkret",
      "Tanya Jawab Interaktif & Refleksi",
    ];
  }

  const text = tps.map((t) => `${t.text} ${t.materi || ""}`).join(" ").toLowerCase();
  const matched: string[] = ["Tanya Jawab Interaktif & Refleksi"];

  if (/diskusi|kelompok|menganalisis|kolaborasi|presentasi|pasangan|pendapat/.test(text)) {
    matched.push("Diskusi Kelompok & Presentasi");
  }
  if (/praktikum|eksperimen|benda|zat|alat|uji|pengamatan|fisik|konkret|laboratorium/.test(text)) {
    matched.push("Eksperimen / Praktikum Konkret");
  }
  if (/masalah|solusi|kasus|pemecahan|evaluasi|tantangan/.test(text)) {
    matched.push("Pembelajaran Berbasis Masalah (PBL)");
  }
  if (/produk|karya|membuat|bagan|skema|mendesain|rancang|proyek/.test(text)) {
    matched.push("Pembelajaran Berbasis Proyek (PBL)");
  }
  if (/simulasi|peran|drama|memeragakan|skenario/.test(text)) {
    matched.push("Simulasi & Bermain Peran (Role Play)");
  }
  if (/permainan|kuis|game|kompetisi|interaktif/.test(text)) {
    matched.push("Permainan Edukatif (Game-Based)");
  }
  if (/demonstrasi|memperagakan|contoh|guru|pemodelan/.test(text)) {
    matched.push("Demonstrasi & Pemodelan Guru");
  }

  if (matched.length === 1) {
    matched.push("Diskusi Kelompok & Presentasi", "Eksperimen / Praktikum Konkret");
  }

  return Array.from(new Set(matched));
};

export const QuickTPShortcut: React.FC<QuickTPShortcutProps> = ({
  identity,
  initialData,
  onGenerateQuickRPM,
  onGoToMenu1,
}) => {
  // Step 1: Informasi Utama State
  const [mapel, setMapel] = useState(initialData?.mapel || "Matematika");
  const [kelasFase, setKelasFase] = useState(initialData?.kelasFase || "Kelas 4 / Fase B");
  const [alokasiWaktu, setAlokasiWaktu] = useState(initialData?.alokasiWaktu || "4 JP per minggu (2 Pertemuan)");

  // Step 2: Karakteristik Murid State
  const [karakteristikMurid, setKarakteristikMurid] = useState(
    initialData?.karakteristikMurid ||
      "Gaya belajar beragam (visual & kinestetik), 25% murid memerlukan pendampingan khusus membaca soal cerita, serta menyukai kegiatan eksperimen kelompok dan media konkret."
  );

  // Step 3: TP Mandiri List State
  const [manualTPs, setManualTPs] = useState<
    { id: string; kode: string; semester: 1 | 2; text: string; materi: string }[]
  >(initialData?.manualTPs || []);

  // Input fields for adding single or bulk TPs
  const [inputMode, setInputMode] = useState<"single" | "bulk">("single");
  const [newTpText, setNewTpText] = useState("");
  const [newTpMateri, setNewTpMateri] = useState("");
  const [newTpSemester, setNewTpSemester] = useState<1 | 2>(1);

  // Bulk input fields
  const [bulkText, setBulkText] = useState("");
  const [bulkSemester, setBulkSemester] = useState<1 | 2>(1);

  // Step 4: Dimensi Profil Lulusan Selection
  const [selectedDimensi, setSelectedDimensi] = useState<DimensiProfil[]>(
    initialData?.selectedDimensi || [
      "Penalaran kritis",
      "Kolaborasi",
      "Kreativitas",
      "Kemandirian",
    ]
  );

  // Step 5: Pendekatan Pembelajaran Selection
  const [selectedPendekatan, setSelectedPendekatan] = useState<string[]>(
    initialData?.selectedPendekatan || [
      "Pembelajaran Mendalam (Deep Learning)",
      "Pembelajaran Berdiferensiasi",
    ]
  );
  const [customPendekatanInput, setCustomPendekatanInput] = useState("");
  const [customPendekatanList, setCustomPendekatanList] = useState<string[]>(
    (initialData?.selectedPendekatan || []).filter(
      (p) => !ALL_PENDEKATAN.some((item) => item.key === p)
    )
  );

  // Step 6: Metode Pembelajaran Selection
  const [selectedMetode, setSelectedMetode] = useState<string[]>(
    initialData?.selectedMetode || [
      "Diskusi Kelompok & Presentasi",
      "Eksperimen / Praktikum Konkret",
      "Tanya Jawab Interaktif & Refleksi",
    ]
  );
  const [customMetodeInput, setCustomMetodeInput] = useState("");
  const [customMetodeList, setCustomMetodeList] = useState<string[]>(
    (initialData?.selectedMetode || []).filter(
      (m) => !ALL_METODE.some((item) => item.key === m)
    )
  );

  // Add Custom Pendekatan
  const handleAddCustomPendekatan = () => {
    if (!customPendekatanInput.trim()) return;
    const val = customPendekatanInput.trim();
    if (!selectedPendekatan.includes(val)) {
      setSelectedPendekatan([...selectedPendekatan, val]);
    }
    if (!customPendekatanList.includes(val)) {
      setCustomPendekatanList([...customPendekatanList, val]);
    }
    setCustomPendekatanInput("");
  };

  // Add Custom Metode
  const handleAddCustomMetode = () => {
    if (!customMetodeInput.trim()) return;
    const val = customMetodeInput.trim();
    if (!selectedMetode.includes(val)) {
      setSelectedMetode([...selectedMetode, val]);
    }
    if (!customMetodeList.includes(val)) {
      setCustomMetodeList([...customMetodeList, val]);
    }
    setCustomMetodeInput("");
  };

  // Presets
  const mapelPresets = [
    "Matematika",
    "Bahasa Indonesia",
    "IPAS (IPA & IPS)",
    "Pendidikan Pancasila",
    "Bahasa Inggris",
    "PJOK",
    "Seni Budaya",
    "Pendidikan Agama",
    "Informatika",
  ];

  const kelasPresets = [
    "Kelas 1 / Fase A",
    "Kelas 2 / Fase A",
    "Kelas 3 / Fase B",
    "Kelas 4 / Fase B",
    "Kelas 5 / Fase C",
    "Kelas 6 / Fase C",
    "Kelas 7 (SMP) / Fase D",
    "Kelas 8 (SMP) / Fase D",
    "Kelas 9 (SMP) / Fase D",
    "Kelas 10 (SMA) / Fase E",
  ];

  // Handlers for Dimensi
  const toggleDimensi = (dim: DimensiProfil) => {
    if (selectedDimensi.includes(dim)) {
      if (selectedDimensi.length === 1) {
        alert("Pilih minimal 1 Dimensi Profil Lulusan.");
        return;
      }
      setSelectedDimensi(selectedDimensi.filter((d) => d !== dim));
    } else {
      setSelectedDimensi([...selectedDimensi, dim]);
    }
  };

  // Handlers for Pendekatan
  const togglePendekatan = (key: string) => {
    if (selectedPendekatan.includes(key)) {
      if (selectedPendekatan.length === 1) {
        alert("Pilih minimal 1 Pendekatan Pembelajaran.");
        return;
      }
      setSelectedPendekatan(selectedPendekatan.filter((k) => k !== key));
    } else {
      setSelectedPendekatan([...selectedPendekatan, key]);
    }
  };

  // Handlers for Metode
  const toggleMetode = (key: string) => {
    if (selectedMetode.includes(key)) {
      if (selectedMetode.length === 1) {
        alert("Pilih minimal 1 Metode Pembelajaran.");
        return;
      }
      setSelectedMetode(selectedMetode.filter((k) => k !== key));
    } else {
      setSelectedMetode([...selectedMetode, key]);
    }
  };

  // Add single TP
  const handleAddTP = () => {
    if (!newTpText.trim()) return;
    const nextNum = manualTPs.length + 1;
    const item = {
      id: `manual-tp-${Date.now()}-${nextNum}`,
      kode: `TP.${nextNum}`,
      semester: newTpSemester,
      text: newTpText.trim(),
      materi: newTpMateri.trim() || `Materi TP ${nextNum}`,
    };
    const updated = [...manualTPs, item];
    setManualTPs(updated);
    setNewTpText("");
    setNewTpMateri("");

    // Auto-recommend Dimensi, Pendekatan & Metode from TP
    setSelectedDimensi(autoRecommendDimensiFromTPs(updated));
    setSelectedPendekatan(autoRecommendPendekatanFromTPs(updated));
    setSelectedMetode(autoRecommendMetodeFromTPs(updated));
  };

  // Bulk add TPs from multiline text paste
  const handleBulkAddTPs = () => {
    if (!bulkText.trim()) return;

    const lines = bulkText
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 3);

    if (lines.length === 0) return;

    const startIndex = manualTPs.length;
    const newItems = lines.map((line, idx) => {
      const cleanText = line.replace(/^[0-9]+[\.\)\-]\s*/, "");
      const num = startIndex + idx + 1;
      return {
        id: `bulk-tp-${Date.now()}-${idx}`,
        kode: `TP.${num}`,
        semester: bulkSemester,
        text: cleanText,
        materi: `Topik TP ${num}`,
      };
    });

    const updated = [...manualTPs, ...newItems];
    setManualTPs(updated);
    setBulkText("");

    // Auto-recommend Dimensi, Pendekatan & Metode from TP
    setSelectedDimensi(autoRecommendDimensiFromTPs(updated));
    setSelectedPendekatan(autoRecommendPendekatanFromTPs(updated));
    setSelectedMetode(autoRecommendMetodeFromTPs(updated));
  };

  // Delete TP
  const handleDeleteTP = (id: string) => {
    const updated = manualTPs.filter((t) => t.id !== id);
    setManualTPs(updated);
    if (updated.length > 0) {
      setSelectedDimensi(autoRecommendDimensiFromTPs(updated));
      setSelectedPendekatan(autoRecommendPendekatanFromTPs(updated));
      setSelectedMetode(autoRecommendMetodeFromTPs(updated));
    }
  };

  // Master Auto-Recommend All (Dimensi, Pendekatan, Metode)
  const handleAutoRecommendAll = () => {
    const recommendedDimensi = autoRecommendDimensiFromTPs(manualTPs);
    const recommendedPendekatan = autoRecommendPendekatanFromTPs(manualTPs);
    const recommendedMetode = autoRecommendMetodeFromTPs(manualTPs);

    setSelectedDimensi(recommendedDimensi);
    setSelectedPendekatan(recommendedPendekatan);
    setSelectedMetode(recommendedMetode);
  };

  // Quick Preset student characteristics
  const addStudentTag = (text: string) => {
    if (karakteristikMurid.includes(text)) return;
    setKarakteristikMurid((prev) => (prev ? `${prev} ${text}` : text));
  };

  // Submit & Generate RPM
  const handleSubmit = () => {
    if (manualTPs.length === 0) {
      alert("Mohon masukkan minimal 1 Tujuan Pembelajaran (TP) terlebih dahulu.");
      return;
    }

    const structuredTPs: TPItem[] = manualTPs.map((t, idx) => ({
      id: t.id,
      bab: `BAB ${Math.floor(idx / 4) + 1}: ${t.materi}`,
      kode: t.kode,
      semester: t.semester,
      kelasTarget: kelasFase.split("/")[0]?.trim() || "Kelas Target",
      lingkupMateri: t.materi,
      tpText: t.text,
      dimensiProfil: selectedDimensi.length > 0 ? selectedDimensi : ["Penalaran kritis", "Kolaborasi"],
      alokasiWaktu: "4 JP",
      selected: true,
    }));

    onGenerateQuickRPM({
      mapel,
      kelasFase,
      alokasiWaktu,
      karakteristikMurid,
      tpList: structuredTPs,
      pendekatan: selectedPendekatan,
      metode: selectedMetode,
      manualTPsRaw: manualTPs,
      selectedDimensi,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner / Header Jalur Pintas */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center space-x-2 bg-black/20 text-amber-200 text-xs font-bold px-3 py-1 rounded-full border border-white/20 w-fit">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" />
            <span>MENU 2: JALUR PINTAS (TP MANDIRI GURU)</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Sudah Punya TP Sendiri? Langsung Generate AI Modul Pembelajaran RPM
          </h2>

          <p className="text-xs sm:text-sm text-amber-100/90 max-w-3xl leading-relaxed">
            Ikuti alur pengisian dari <strong>Informasi Utama</strong>, <strong>Karakteristik Murid</strong>, <strong>Tujuan Pembelajaran</strong>, <strong>Dimensi Profil Lulusan</strong>, hingga pilihan <strong>Pendekatan & Metode Pembelajaran</strong>.
          </p>
        </div>
      </div>

      {/* SEQUENTIAL FLOW FORM SECTIONS */}
      <div className="space-y-6">
        {/* ROW 1: Step 1 (Informasi Utama) & Step 2 (Karakteristik Murid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* STEP 1: Informasi Utama Pembelajaran */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b pb-3 flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                1
              </span>
              <GraduationCap className="w-4 h-4 text-amber-600" />
              <span>Informasi Utama Pembelajaran</span>
            </h3>

            {/* Mata Pelajaran */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Mata Pelajaran <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={mapel}
                onChange={(e) => setMapel(e.target.value)}
                placeholder="Contoh: Matematika / IPAS / Bahasa Indonesia"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-medium"
              />
              {/* Presets */}
              <div className="flex flex-wrap gap-1 pt-1">
                {mapelPresets.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMapel(m)}
                    className={`text-[10px] px-2 py-0.5 rounded-md border font-medium transition-all ${
                      mapel === m
                        ? "bg-amber-100 text-amber-900 border-amber-300 font-bold"
                        : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Kelas & Fase */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Kelas & Fase <span className="text-red-500">*</span>
              </label>
              <select
                value={kelasFase}
                onChange={(e) => setKelasFase(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 font-medium"
              >
                {kelasPresets.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {/* Alokasi Waktu */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Alokasi Waktu Pembelajaran <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={alokasiWaktu}
                onChange={(e) => setAlokasiWaktu(e.target.value)}
                placeholder="Contoh: 4 JP per minggu (2 x 35 Menit)"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 font-medium"
              />
            </div>
          </div>

          {/* STEP 2: Karakteristik & Kesiapan Murid */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3.5">
              <h3 className="text-sm font-bold text-slate-900 border-b pb-3 flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                  2
                </span>
                <UserCheck className="w-4 h-4 text-amber-600" />
                <span>Karakteristik & Kesiapan Murid</span>
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed">
                Sebutkan profil, gaya belajar, kesiapan awal, atau kebutuhan khusus murid di kelas Anda agar AI menyesuaikan strategi diferensiasi RPM:
              </p>

              <textarea
                rows={4}
                value={karakteristikMurid}
                onChange={(e) => setKarakteristikMurid(e.target.value)}
                placeholder="Contoh: Dominan gaya belajar visual & kinestetik, 20% butuh bimbingan membaca soal cerita, suka belajar kelompok dengan media konkret..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 leading-relaxed font-medium"
              />
            </div>

            {/* Quick Suggestion Tags */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <span className="text-[11px] font-semibold text-slate-600 flex items-center space-x-1">
                <Lightbulb className="w-3 h-3 text-amber-500" />
                <span>Klik Opsi Tambahan Cepat:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Visual & Kinestetik",
                  "20% Perlu Bimbingan Khusus",
                  "Suka Eksperimen Kelompok",
                  "Mampu Diskusi Sebaya",
                  "Berminat Media Digital",
                ].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => addStudentTag(tag)}
                    className="text-[10px] bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 px-2 py-0.5 rounded-md font-medium transition-all"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STEP 3: Tujuan Pembelajaran (TP Mandiri Guru) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                3
              </span>
              <BookOpen className="w-4 h-4 text-amber-600" />
              <span>Tujuan Pembelajaran (TP Mandiri Guru)</span>
            </h3>
            <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-lg">
              Total: {manualTPs.length} TP Terdaftar
            </span>
          </div>

          {/* Form Input for adding new TP */}
          <div className="bg-amber-50/60 rounded-2xl border border-amber-200/90 p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/80 pb-2.5">
              <span className="text-xs font-extrabold text-amber-950 flex items-center space-x-1.5">
                <Plus className="w-4 h-4 text-amber-600" />
                <span>Isi / Tambahkan TP Anda di Sini:</span>
              </span>

              {/* Input Mode Toggle */}
              <div className="flex items-center bg-amber-100/80 p-0.5 rounded-lg border border-amber-200">
                <button
                  type="button"
                  onClick={() => setInputMode("single")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${
                    inputMode === "single"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-amber-900 hover:text-slate-900"
                  }`}
                >
                  ✍️ Ketik Satu TP
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode("bulk")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${
                    inputMode === "bulk"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-amber-900 hover:text-slate-900"
                  }`}
                >
                  📋 Salin-Tempel Banyak TP
                </button>
              </div>
            </div>

            {/* SINGLE TP MODE */}
            {inputMode === "single" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                      Lingkup Materi / Topik
                    </label>
                    <input
                      type="text"
                      value={newTpMateri}
                      onChange={(e) => setNewTpMateri(e.target.value)}
                      placeholder="Contoh: Operasi Penjumlahan & Pengurangan"
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                      Semester Target
                    </label>
                    <select
                      value={newTpSemester}
                      onChange={(e) => setNewTpSemester(Number(e.target.value) as 1 | 2)}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                    >
                      <option value={1}>Semester 1 (Ganjil)</option>
                      <option value={2}>Semester 2 (Genap)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                    Kalimat Tujuan Pembelajaran (TP)
                  </label>
                  <textarea
                    rows={2}
                    value={newTpText}
                    onChange={(e) => setNewTpText(e.target.value)}
                    placeholder="Contoh: Peserta didik mampu menganalisis hubungan antara bentuk dan fungsi bagian tubuh tumbuhan..."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 leading-relaxed font-medium"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddTP}
                  disabled={!newTpText.trim()}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambahkan ke Daftar TP Mandiri</span>
                </button>
              </div>
            )}

            {/* BULK PASTE MODE */}
            {inputMode === "bulk" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-semibold text-slate-700">
                    Tempel Teks Banyak TP Sekaligus (1 Baris = 1 TP)
                  </label>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11px] font-semibold text-slate-600">Semester:</span>
                    <select
                      value={bulkSemester}
                      onChange={(e) => setBulkSemester(Number(e.target.value) as 1 | 2)}
                      className="px-2 py-1 text-xs rounded-md border border-slate-300 bg-white font-medium"
                    >
                      <option value={1}>Semester 1</option>
                      <option value={2}>Semester 2</option>
                    </select>
                  </div>
                </div>

                <textarea
                  rows={4}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={`Contoh tempelkan teks TP Anda:\n1. Peserta didik dapat membaca dan menulis bilangan cacah sampai 10.000\n2. Peserta didik dapat menyelesaikan penjumlahan pecahan bernilai sama\n3. Peserta didik dapat menyajikan data dalam diagram batang`}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 leading-relaxed font-medium font-mono"
                />

                <button
                  type="button"
                  onClick={handleBulkAddTPs}
                  disabled={!bulkText.trim()}
                  className="w-full py-2 bg-amber-800 hover:bg-amber-900 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Impor & Tambahkan Semua TP Sekaligus</span>
                </button>
              </div>
            )}
          </div>

          {/* Existing TP Cards List */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-800 flex items-center justify-between">
              <span>Daftar TP yang Siap Digenerate ({manualTPs.length}):</span>
              {manualTPs.length > 0 && (
                <span className="text-[11px] text-amber-700 font-medium">
                  💡 TP di bawah ini otomatis dianalisis untuk Dimensi Profil di Step 4
                </span>
              )}
            </h4>

            {manualTPs.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-amber-200 rounded-2xl bg-amber-50/40 space-y-2 px-4">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto font-bold text-base">
                  ✍️
                </div>
                <h4 className="text-xs font-bold text-slate-800">
                  Belum Ada TP Mandiri yang Dimasukkan
                </h4>
                <p className="text-xs text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
                  Silakan isi form di atas untuk menambahkan TP Anda. Anda dapat mengetik satu per satu atau menyalin-menempel banyak TP sekaligus.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {manualTPs.map((tp) => (
                  <div
                    key={tp.id}
                    className="p-3 bg-slate-50/90 rounded-xl border border-slate-200 hover:border-amber-400 transition-all space-y-2 relative group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="bg-amber-800 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                            {tp.kode}
                          </span>
                          <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md">
                            Semester {tp.semester}
                          </span>
                          <span className="bg-slate-200/80 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md truncate max-w-[150px]">
                            {tp.materi}
                          </span>
                        </div>
                        <p className="text-xs text-slate-800 font-medium leading-relaxed pt-0.5">
                          {tp.text}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteTP(tp.id)}
                        className="text-slate-400 hover:text-red-600 p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                        title="Hapus TP"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MASTER 1-CLICK AUTO RECOMMENDATION BANNER */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-4 text-slate-950 shadow-md flex flex-wrap items-center justify-between gap-3 border border-amber-400">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/90 flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-700 fill-amber-500" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wide text-slate-950">
                Satu Klik Rekomendasi Otomatis Lengkap
              </h4>
              <p className="text-xs font-medium text-slate-900">
                Sistem secara cerdas merekomendasikan Dimensi Profil, Pendekatan, & Metode Pembelajaran dari analisis kata kunci TP Anda.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAutoRecommendAll}
            className="px-4 py-2.5 bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2 transform active:scale-95 shrink-0 border border-amber-400/40"
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>⚡ Rekomendasikan Otomatis Semua (Dimensi, Pendekatan & Metode)</span>
          </button>
        </div>

        {/* STEP 4: Dimensi Profil Lulusan / Profil Pelajar Pancasila Selection */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                4
              </span>
              <Award className="w-4 h-4 text-amber-600" />
              <span>Dimensi Profil Lulusan (Profil Pelajar Pancasila)</span>
            </h3>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => {
                  const recommended = autoRecommendDimensiFromTPs(manualTPs);
                  setSelectedDimensi(recommended);
                }}
                className="text-[10px] bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold px-2.5 py-1 rounded-md border border-amber-300 transition-all flex items-center space-x-1"
                title="Otomatis merekomendasikan dimensi berdasarkan analisis kata kunci TP"
              >
                <Sparkles className="w-3 h-3 text-amber-700" />
                <span>Auto-Rekomendasi dari TP</span>
              </button>
              <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                {selectedDimensi.length} Terpilih
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Sistem secara otomatis merekomendasikan Dimensi Profil berdasarkan analisis kata kunci TP yang Anda masukkan di atas. Anda dapat mencentang atau menyesuaikannya secara manual:
            </p>
            {manualTPs.length > 0 && (
              <div className="text-[11px] text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 font-semibold flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Rekomendasi otomatis telah disesuaikan dengan isi {manualTPs.length} TP Anda.</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ALL_DIMENSI_PROFIL.map((item) => {
              const isChecked = selectedDimensi.includes(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleDimensi(item.key)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start space-x-2.5 ${
                    isChecked
                      ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-2xs"
                      : "bg-slate-50/80 border-slate-200 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <div
                    className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                      isChecked
                        ? "bg-amber-600 border-amber-600 text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <div className={`text-xs font-bold ${isChecked ? "text-amber-950" : "text-slate-700"}`}>
                      {item.label}
                    </div>
                    <div className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                      {item.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ROW 3: Step 5 (Pendekatan) & Step 6 (Metode Pembelajaran) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* STEP 5: Pendekatan Pembelajaran */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                  5
                </span>
                <Compass className="w-4 h-4 text-amber-600" />
                <span>Pendekatan Pembelajaran</span>
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    const recommended = autoRecommendPendekatanFromTPs(manualTPs);
                    setSelectedPendekatan(recommended);
                  }}
                  className="text-[10px] bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold px-2 py-0.5 rounded border border-amber-300 transition-all flex items-center space-x-1"
                  title="Auto rekomendasi pendekatan dari TP"
                >
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  <span>Auto Pendekatan</span>
                </button>
                <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  {selectedPendekatan.length} Terpilih
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Pilih satu atau beberapa Pendekatan Pembelajaran yang ingin Anda terapkan dalam Modul RPM ini (tinggal klik untuk memilih):
            </p>

            <div className="space-y-2">
              {ALL_PENDEKATAN.map((item) => {
                const isChecked = selectedPendekatan.includes(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => togglePendekatan(item.key)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start space-x-2.5 ${
                      isChecked
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-2xs"
                        : "bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                        isChecked
                          ? "bg-amber-600 border-amber-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className={`text-xs font-bold ${isChecked ? "text-amber-950" : "text-slate-800"}`}>
                        {item.label}
                      </div>
                      <div className="text-[10px] text-slate-500 leading-snug">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Custom Pendekatan List */}
              {customPendekatanList.map((customKey) => {
                const isChecked = selectedPendekatan.includes(customKey);
                return (
                  <div
                    key={customKey}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between space-x-2.5 ${
                      isChecked
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-2xs"
                        : "bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePendekatan(customKey)}
                      className="flex items-center space-x-2.5 min-w-0 flex-1 text-left"
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isChecked
                            ? "bg-amber-600 border-amber-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-xs font-bold text-amber-950 truncate">
                        {customKey} (Custom)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomPendekatanList(customPendekatanList.filter((p) => p !== customKey));
                        setSelectedPendekatan(selectedPendekatan.filter((p) => p !== customKey));
                      }}
                      className="text-slate-400 hover:text-red-600 text-xs p-1"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}

              {/* Add Custom Pendekatan Form */}
              <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                <input
                  type="text"
                  value={customPendekatanInput}
                  onChange={(e) => setCustomPendekatanInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomPendekatan();
                    }
                  }}
                  placeholder="+ Tambah Pendekatan Lainnya..."
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                />
                <button
                  type="button"
                  onClick={handleAddCustomPendekatan}
                  disabled={!customPendekatanInput.trim()}
                  className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all"
                >
                  Tambah
                </button>
              </div>
            </div>
          </div>

          {/* STEP 6: Metode Pembelajaran */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                  6
                </span>
                <Layers className="w-4 h-4 text-amber-600" />
                <span>Metode Pembelajaran</span>
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    const recommended = autoRecommendMetodeFromTPs(manualTPs);
                    setSelectedMetode(recommended);
                  }}
                  className="text-[10px] bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold px-2 py-0.5 rounded border border-amber-300 transition-all flex items-center space-x-1"
                  title="Auto rekomendasi metode dari TP"
                >
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  <span>Auto Metode</span>
                </button>
                <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  {selectedMetode.length} Terpilih
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Pilih variasi Metode Pembelajaran yang akan memandu ragam aktivitas siswa selama pembelajaran (tinggal klik untuk memilih):
            </p>

            <div className="space-y-2">
              {ALL_METODE.map((item) => {
                const isChecked = selectedMetode.includes(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleMetode(item.key)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start space-x-2.5 ${
                      isChecked
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-2xs"
                        : "bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                        isChecked
                          ? "bg-amber-600 border-amber-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className={`text-xs font-bold ${isChecked ? "text-amber-950" : "text-slate-800"}`}>
                        {item.label}
                      </div>
                      <div className="text-[10px] text-slate-500 leading-snug">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Custom Metode List */}
              {customMetodeList.map((customKey) => {
                const isChecked = selectedMetode.includes(customKey);
                return (
                  <div
                    key={customKey}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between space-x-2.5 ${
                      isChecked
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-2xs"
                        : "bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleMetode(customKey)}
                      className="flex items-center space-x-2.5 min-w-0 flex-1 text-left"
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isChecked
                            ? "bg-amber-600 border-amber-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-xs font-bold text-amber-950 truncate">
                        {customKey} (Custom)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomMetodeList(customMetodeList.filter((m) => m !== customKey));
                        setSelectedMetode(selectedMetode.filter((m) => m !== customKey));
                      }}
                      className="text-slate-400 hover:text-red-600 text-xs p-1"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}

              {/* Add Custom Metode Form */}
              <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                <input
                  type="text"
                  value={customMetodeInput}
                  onChange={(e) => setCustomMetodeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomMetode();
                    }
                  }}
                  placeholder="+ Tambah Metode Lainnya..."
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                />
                <button
                  type="button"
                  onClick={handleAddCustomMetode}
                  disabled={!customMetodeInput.trim()}
                  className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all"
                >
                  Tambah
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ACTION BANNER: GENERATE RPM BUTTON */}
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 rounded-2xl p-6 border border-amber-300/90 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1.5">
            <span className="text-sm font-extrabold text-amber-950 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Semua Komponen Pembelajaran Siap Digenerate</span>
            </span>
            <p className="text-xs text-amber-900/90 leading-relaxed max-w-2xl">
              Sebanyak <strong>{manualTPs.length} TP Mandiri</strong>, <strong>{selectedDimensi.length} Dimensi Profil</strong>, <strong>{selectedPendekatan.length} Pendekatan</strong>, dan <strong>{selectedMetode.length} Metode</strong> akan disusun menjadi Modul Pembelajaran Rencana Pembelajaran Mendalam (RPM).
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto px-7 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-orange-500/25 transition-all transform active:scale-95 flex items-center justify-center space-x-2.5 border border-amber-400/60 shrink-0 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-current text-slate-950" />
            <span>🚀 Generate AI Modul RPM Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
