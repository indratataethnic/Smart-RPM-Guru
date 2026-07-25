import React, { useState } from "react";
import { Header } from "./components/Header";
import { IdentityModal } from "./components/IdentityModal";
import { HomeLandingScreen } from "./components/HomeLandingScreen";
import { Step1CPToTP } from "./components/Step1CPToTP";
import { Step2ATP } from "./components/Step2ATP";
import { Step3ProtaPromes } from "./components/Step3ProtaPromes";
import { Step4KKTP } from "./components/Step4KKTP";
import { Step5RPM } from "./components/Step5RPM";
import { Step6Jurnal } from "./components/Step6Jurnal";
import { QuickTPShortcut, QuickData } from "./components/QuickTPShortcut";
import { SchoolIdentity, CPData, TPItem, ATPItem, RPMData } from "./types";
import { CP_DATABASE } from "./data/cpDatabase";
import { Zap, Edit3, BookOpen } from "lucide-react";

export default function App() {
  const [activeMenu, setActiveMenu] = useState<"home" | "cp_analysis" | "quick_tp">("home");
  const [activeStep, setActiveStep] = useState<number>(1);
  const [quickRpmGenerated, setQuickRpmGenerated] = useState<boolean>(false);
  const [quickMenuData, setQuickMenuData] = useState<QuickData>({
    mapel: "Matematika",
    kelasFase: "Kelas 4 / Fase B",
    alokasiWaktu: "4 JP per minggu (2 Pertemuan)",
    karakteristikMurid: "Gaya belajar beragam (visual & kinestetik), 25% murid memerlukan pendampingan khusus membaca soal cerita, serta menyukai kegiatan eksperimen kelompok dan media konkret.",
    manualTPs: [],
    selectedDimensi: ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"],
    selectedPendekatan: [
      "Pembelajaran Mendalam (Deep Learning)",
      "Pembelajaran Berdiferensiasi",
    ],
    selectedMetode: [
      "Diskusi Kelompok & Presentasi",
      "Eksperimen / Praktikum Konkret",
      "Tanya Jawab Interaktif & Refleksi",
    ],
  });
  const [isIdentityModalOpen, setIsIdentityModalOpen] = useState<boolean>(false);
  const [customKarakterMurid, setCustomKarakterMurid] = useState<string>("");

  // Default School Identity State
  const [identity, setIdentity] = useState<SchoolIdentity>({
    satuanPendidikan: "SD Negeri 1 Pembina",
    tahunPelajaran: "2026/2027",
    semester: "1 (Ganjil)",
    kotaPenetapan: "Jakarta",
    tanggalPenetapan: "15 Juli 2026",
    namaGuru: "Budi Santoso, S.Pd.",
    nipGuru: "19880512 201201 1 002",
    namaKepalaSekolah: "Dr. Hj. Siti Rahmah, M.Pd.",
    nipKepalaSekolah: "19750314 199903 2 001",
    alokasiHariEfektifS1: 18,
    alokasiHariEfektifS2: 16,
  });

  // Default Active CP & TP State
  const defaultCP = CP_DATABASE[3]; // IPAS SD Fase B
  const [activeCP, setActiveCP] = useState<CPData | null>(defaultCP);

  const [savedTPs, setSavedTPs] = useState<TPItem[]>([
    {
      id: "tp-def-1",
      kode: "TP.1.1",
      semester: 1,
      lingkupMateri: "Bagian Tubuh Tumbuhan & Fungsinya",
      tpText: "Peserta didik dapat menganalisis hubungan antara bentuk dan fungsi bagian tubuh tumbuhan melalui pengamatan lingkungan sekitar.",
      dimensiProfil: ["Penalaran kritis", "Kreativitas", "Kolaborasi"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-2",
      kode: "TP.1.2",
      semester: 1,
      lingkupMateri: "Proses Fotosintesis & Ekosistem",
      tpText: "Peserta didik mampu mensimulasikan proses fotosintesis pada tumbuhan dan dampaknya terhadap ketersediaan oksigen bumi.",
      dimensiProfil: ["Penalaran kritis", "Kolaborasi", "Komunikasi"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-3",
      kode: "TP.1.3",
      semester: 1,
      lingkupMateri: "Siklus Hidup Tumbuhan",
      tpText: "Peserta didik dapat membuat bagan alur siklus hidup tumbuhan perkembangbiakan vegetatif dan generatif.",
      dimensiProfil: ["Kreativitas", "Kemandirian"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-4",
      kode: "TP.2.1",
      semester: 2,
      lingkupMateri: "Wujud Zat & Perubahannya",
      tpText: "Peserta didik dapat menganalisis wujud zat (padat, cair, gas) serta perubahan wujud zat dalam kehidupan sehari-hari.",
      dimensiProfil: ["Penalaran kritis", "Kemandirian"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-5",
      kode: "TP.2.2",
      semester: 2,
      lingkupMateri: "Gaya & Gerak di Lingkungan Sekitar",
      tpText: "Peserta didik mampu mengidentifikasi ragam gaya (otot, gesek, magnet, gravitasi) dan pengaruhnya terhadap gerak benda.",
      dimensiProfil: ["Penalaran kritis", "Kreativitas"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-6",
      kode: "TP.2.3",
      semester: 2,
      lingkupMateri: "Pelestarian Alam & Tradisi Lokal",
      tpText: "Peserta didik dapat mengevaluasi upaya pelestarian lingkungan serta ragam tradisi/budaya di daerah tempat tinggalnya.",
      dimensiProfil: ["Kewargaan", "Keimanan dan ketakwaan"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
  ]);

  const [atpList, setAtpList] = useState<ATPItem[]>([
    {
      id: "atp-def-1",
      urutan: 1,
      elemen: defaultCP.elemen,
      cpText: defaultCP.cpText,
      tpKode: "TP.1",
      tpText: "Peserta didik dapat menganalisis hubungan antara bentuk dan fungsi bagian tubuh tumbuhan melalui pengamatan lingkungan sekitar.",
      materiTopik: "Bagian Tubuh Tumbuhan & Fungsinya",
      atpDeskripsi: "Tahap awal memahami struktur fisik fisik tumbuhan.",
      alokasiWaktu: "4 JP",
      semester: 1,
    },
    {
      id: "atp-def-2",
      urutan: 2,
      elemen: defaultCP.elemen,
      cpText: defaultCP.cpText,
      tpKode: "TP.2",
      tpText: "Peserta didik mampu mensimulasikan proses fotosintesis pada tumbuhan dan dampaknya terhadap ketersediaan oksigen bumi.",
      materiTopik: "Proses Fotosintesis Tumbuhan",
      atpDeskripsi: "Memahami mekanisme fotosintesis secara kontekstual.",
      alokasiWaktu: "4 JP",
      semester: 1,
    },
    {
      id: "atp-def-3",
      urutan: 3,
      elemen: defaultCP.elemen,
      cpText: defaultCP.cpText,
      tpKode: "TP.3",
      tpText: "Peserta didik dapat membuat bagan alur siklus hidup tumbuhan perkembangbiakan vegetatif dan generatif.",
      materiTopik: "Siklus Hidup & Perkembangbiakan Tumbuhan",
      atpDeskripsi: "Mendesain skema pertumbuhan tanaman.",
      alokasiWaktu: "4 JP",
      semester: 1,
    },
    {
      id: "atp-def-4",
      urutan: 4,
      elemen: defaultCP.elemen,
      cpText: defaultCP.cpText,
      tpKode: "TP.4",
      tpText: "Peserta didik dapat mengidentifikasi peran tumbuhan sebagai produsen utama dalam rantai makanan ekosistem lokal.",
      materiTopik: "Peran Tumbuhan dalam Ekosistem",
      atpDeskripsi: "Analisis dampak keberadaan tumbuhan pada lingkungan.",
      alokasiWaktu: "4 JP",
      semester: 2,
    },
  ]);

  // Persistent RPM Cache state across step navigation
  const [rpmCache, setRpmCache] = useState<Record<string, RPMData>>({});

  // Menu 2 independent sub-tab state (RPM, KKTP, Jurnal)
  const [quickSubTab, setQuickSubTab] = useState<"rpm" | "kktp" | "jurnal">("rpm");

  // Step Progression Handler from Step 1
  const handleProceedToATP = (selectedTPs: TPItem[], cpObj: CPData) => {
    setActiveCP(cpObj);
    setSavedTPs(selectedTPs);

    // Update ATP List
    const newAtpList: ATPItem[] = selectedTPs.map((tp, idx) => ({
      id: `atp-p-${Date.now()}-${idx}`,
      urutan: idx + 1,
      elemen: cpObj.elemen,
      cpText: cpObj.cpText,
      tpKode: tp.kode,
      tpText: tp.tpText,
      materiTopik: tp.lingkupMateri,
      atpDeskripsi: `Alur pembelajaran ${idx + 1}: ${tp.tpText.slice(0, 40)}...`,
      alokasiWaktu: tp.alokasiWaktu || "4 JP",
      semester: idx < Math.ceil(selectedTPs.length / 2) ? 1 : 2,
    }));

    setAtpList(newAtpList);
    setActiveStep(2);
  };

  // Shortcut Handler: "Pintas: Sudah Punya TP ➔ RPM"
  const handleQuickJumpRPM = () => {
    setActiveMenu("quick_tp");
  };

  // Menu 2: Generate Quick RPM from manual TP input
  const handleGenerateQuickRPM = (data: {
    mapel: string;
    kelasFase: string;
    alokasiWaktu: string;
    karakteristikMurid: string;
    tpList: TPItem[];
    pendekatan?: string[];
    metode?: string[];
    manualTPsRaw?: { id: string; kode: string; semester: 1 | 2; text: string; materi: string }[];
    selectedDimensi?: any[];
  }) => {
    // Save state so going back to edit TP keeps everything intact
    setQuickMenuData({
      mapel: data.mapel,
      kelasFase: data.kelasFase,
      alokasiWaktu: data.alokasiWaktu,
      karakteristikMurid: data.karakteristikMurid,
      manualTPs: data.manualTPsRaw || data.tpList.map((t) => ({ id: t.id, kode: t.kode, semester: t.semester || 1, text: t.tpText, materi: t.lingkupMateri })),
      selectedDimensi: (data.selectedDimensi as any) || ["Penalaran kritis", "Kolaborasi", "Kreativitas", "Kemandirian"],
      selectedPendekatan: data.pendekatan || [],
      selectedMetode: data.metode || [],
    });

    // 1. Create synthetic CPData matching teacher's input
    const syntheticCP: CPData = {
      id: `cp-quick-${Date.now()}`,
      jenjang: "SD",
      fase: data.kelasFase.includes("Fase A")
        ? "Fase A"
        : data.kelasFase.includes("Fase B")
        ? "Fase B"
        : data.kelasFase.includes("Fase C")
        ? "Fase C"
        : data.kelasFase.includes("Fase D")
        ? "Fase D"
        : "Fase E",
      kelas: data.kelasFase.split("/")[0]?.trim() || "Kelas Target",
      mapel: data.mapel,
      elemen: `Capaian Pembelajaran Utama - ${data.mapel}`,
      cpText: `Peserta didik mampu menguasai kompetensi dasar ${data.mapel} pada ${data.kelasFase} secara mendalam, kritis, dan komunikatif sesuai dengan alokasi ${data.alokasiWaktu}.`,
      sumber: "Daftar TP Mandiri Guru",
    };

    setActiveCP(syntheticCP);
    setSavedTPs(data.tpList);

    let combinedKarakter = data.karakteristikMurid;
    if (data.pendekatan && data.pendekatan.length > 0) {
      combinedKarakter += ` | Pendekatan Pembelajaran: ${data.pendekatan.join(", ")}`;
    }
    if (data.metode && data.metode.length > 0) {
      combinedKarakter += ` | Metode Pembelajaran: ${data.metode.join(", ")}`;
    }
    setCustomKarakterMurid(combinedKarakter);

    // 2. Generate ATP list from manual TPs
    const newAtpList: ATPItem[] = data.tpList.map((tp, idx) => ({
      id: `atp-quick-${Date.now()}-${idx}`,
      urutan: idx + 1,
      elemen: syntheticCP.elemen,
      cpText: syntheticCP.cpText,
      tpKode: tp.kode,
      tpText: tp.tpText,
      materiTopik: tp.lingkupMateri,
      atpDeskripsi: `Alur tujuan pembelajaran ke-${idx + 1}: ${tp.tpText.slice(0, 50)}...`,
      alokasiWaktu: tp.alokasiWaktu || "4 JP",
      semester: tp.semester || 1,
    }));

    setAtpList(newAtpList);

    // Reset sub-tab to RPM & Stay in Menu 2
    setQuickSubTab("rpm");
    setQuickRpmGenerated(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Header Bar */}
      <Header
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        identity={identity}
        onOpenIdentityModal={() => setIsIdentityModalOpen(true)}
        onQuickJumpRPM={handleQuickJumpRPM}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {/* HOME: Landing Menu Chooser */}
        {activeMenu === "home" && (
          <HomeLandingScreen
            identity={identity}
            onSelectMenu1={() => {
              setActiveMenu("cp_analysis");
              setActiveStep(1);
            }}
            onSelectMenu2={() => {
              setActiveMenu("quick_tp");
            }}
          />
        )}

        {/* MENU 2: Jalur Pintas (TP Mandiri Guru) */}
        {activeMenu === "quick_tp" && (
          <>
            {!quickRpmGenerated ? (
              <QuickTPShortcut
                identity={identity}
                initialData={quickMenuData}
                onGenerateQuickRPM={handleGenerateQuickRPM}
                onGoToMenu1={() => setActiveMenu("cp_analysis")}
              />
            ) : (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
                {/* Menu 2 Header Banner for Generated RPM */}
                <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-2xl p-5 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center space-x-2 bg-black/20 text-amber-200 text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                      <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" />
                      <span>MENU 2: MODUL RPM DARI TP MANDIRI GURU</span>
                    </div>
                    <h2 className="text-lg font-extrabold">
                      Perencanaan Pembelajaran Mandiri (Jalur Pintas Guru)
                    </h2>
                    <p className="text-xs text-amber-100">
                      Mata Pelajaran: <strong>{activeCP?.mapel}</strong> ({atpList.length} TP Mandiri Terproses)
                    </p>
                  </div>

                  <button
                    onClick={() => setQuickRpmGenerated(false)}
                    className="px-4 py-2 bg-white text-slate-900 font-extrabold text-xs rounded-xl hover:bg-amber-50 transition-all border border-amber-200 shadow-xs flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-amber-700" />
                    <span>✏️ Ubah / Tambah TP Mandiri</span>
                  </button>
                </div>

                {/* Self-contained Sub-tabs for Menu 2 */}
                <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setQuickSubTab("rpm")}
                    className={`flex-1 min-w-[180px] px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      quickSubTab === "rpm"
                        ? "bg-amber-600 text-white shadow-md"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
                    }`}
                  >
                    <span>📝 Modul RPM (Rencana Pembelajaran)</span>
                  </button>

                  <button
                    onClick={() => setQuickSubTab("kktp")}
                    className={`flex-1 min-w-[180px] px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      quickSubTab === "kktp"
                        ? "bg-amber-600 text-white shadow-md"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
                    }`}
                  >
                    <span>📊 Rubrik KKTP</span>
                  </button>

                  <button
                    onClick={() => setQuickSubTab("jurnal")}
                    className={`flex-1 min-w-[180px] px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      quickSubTab === "jurnal"
                        ? "bg-amber-600 text-white shadow-md"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
                    }`}
                  >
                    <span>📖 Jurnal Harian Mengajar</span>
                  </button>
                </div>

                {/* Render active sub-tab view inside Menu 2 */}
                {quickSubTab === "rpm" && (
                  <Step5RPM
                    atpList={atpList}
                    activeCP={activeCP}
                    identity={identity}
                    initialKarakteristikMurid={customKarakterMurid}
                    selectedDimensi={quickMenuData.selectedDimensi}
                    selectedPendekatan={quickMenuData.selectedPendekatan}
                    selectedMetode={quickMenuData.selectedMetode}
                    rpmCache={rpmCache}
                    setRpmCache={setRpmCache}
                    onProceedToKKTP={() => setQuickSubTab("kktp")}
                    onProceedToJurnal={() => setQuickSubTab("jurnal")}
                  />
                )}

                {quickSubTab === "kktp" && (
                  <Step4KKTP
                    atpList={atpList}
                    identity={identity}
                    onProceedToRPM={() => setQuickSubTab("rpm")}
                    onProceedToJurnal={() => setQuickSubTab("jurnal")}
                  />
                )}

                {quickSubTab === "jurnal" && (
                  <Step6Jurnal
                    atpList={atpList}
                    identity={identity}
                  />
                )}
              </div>
            )}
          </>
        )}

        {/* MENU 1: Analisis CP Lengkap & Step Flow */}
        {activeMenu === "cp_analysis" && (
          <>
            {activeStep === 1 && (
              <Step1CPToTP
                onProceedToATP={handleProceedToATP}
                savedTPs={savedTPs}
                currentCP={activeCP}
              />
            )}

            {activeStep === 2 && (
              <Step2ATP
                selectedTPs={savedTPs}
                activeCP={activeCP}
                identity={identity}
                atpList={atpList}
                setAtpList={setAtpList}
                onProceedToProta={() => setActiveStep(3)}
                onProceedToRPM={() => setActiveStep(5)}
              />
            )}

            {activeStep === 3 && (
              <Step3ProtaPromes
                atpList={atpList}
                identity={identity}
                onProceedToKKTP={() => setActiveStep(4)}
                onProceedToRPM={() => setActiveStep(5)}
              />
            )}

            {activeStep === 4 && (
              <Step4KKTP
                atpList={atpList}
                identity={identity}
                onProceedToRPM={() => setActiveStep(5)}
                onProceedToJurnal={() => setActiveStep(6)}
              />
            )}

            {activeStep === 5 && (
              <Step5RPM
                atpList={atpList}
                activeCP={activeCP}
                identity={identity}
                initialKarakteristikMurid={customKarakterMurid}
                selectedDimensi={quickMenuData.selectedDimensi}
                selectedPendekatan={quickMenuData.selectedPendekatan}
                selectedMetode={quickMenuData.selectedMetode}
                rpmCache={rpmCache}
                setRpmCache={setRpmCache}
                onProceedToKKTP={() => setActiveStep(4)}
                onProceedToJurnal={() => setActiveStep(6)}
              />
            )}

            {activeStep === 6 && (
              <Step6Jurnal
                atpList={atpList}
                identity={identity}
              />
            )}
          </>
        )}
      </main>

      {/* Identity Configuration Modal */}
      <IdentityModal
        isOpen={isIdentityModalOpen}
        onClose={() => setIsIdentityModalOpen(false)}
        identity={identity}
        onSave={(updated) => setIdentity(updated)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Smart RPM — Modul Rencana Pembelajaran Mendalam Kurikulum Merdeka</p>
          <p className="text-slate-500">
            Mendukung Seluruh Jenjang: PAUD, SD, SMP, SMA & SMK
          </p>
        </div>
      </footer>
    </div>
  );
}
