import React, { useState } from "react";
import { Header } from "./components/Header";
import { IdentityModal } from "./components/IdentityModal";
import { Step1CPToTP } from "./components/Step1CPToTP";
import { Step2ATP } from "./components/Step2ATP";
import { Step3ProtaPromes } from "./components/Step3ProtaPromes";
import { Step4KKTP } from "./components/Step4KKTP";
import { Step5RPM } from "./components/Step5RPM";
import { Step6Jurnal } from "./components/Step6Jurnal";
import { SchoolIdentity, CPData, TPItem, ATPItem } from "./types";
import { CP_DATABASE } from "./data/cpDatabase";

export default function App() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isIdentityModalOpen, setIsIdentityModalOpen] = useState<boolean>(false);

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
      kode: "TP.1",
      lingkupMateri: "Bagian Tubuh Tumbuhan",
      tpText: "Peserta didik dapat menganalisis hubungan antara bentuk dan fungsi bagian tubuh tumbuhan melalui pengamatan lingkungan sekitar.",
      dimensiProfil: ["Penalaran kritis", "Kreativitas", "Kolaborasi"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-2",
      kode: "TP.2",
      lingkupMateri: "Proses Fotosintesis",
      tpText: "Peserta didik mampu mensimulasikan proses fotosintesis pada tumbuhan dan dampaknya terhadap ketersediaan oksigen bumi.",
      dimensiProfil: ["Penalaran kritis", "Kolaborasi", "Komunikasi"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-3",
      kode: "TP.3",
      lingkupMateri: "Siklus Hidup Tumbuhan",
      tpText: "Peserta didik dapat membuat bagan alur siklus hidup tumbuhan perkembangbiakan vegetatif dan generatif.",
      dimensiProfil: ["Kreativitas", "Kemandirian"],
      alokasiWaktu: "4 JP",
      selected: true,
    },
    {
      id: "tp-def-4",
      kode: "TP.4",
      lingkupMateri: "Interaksi Tumbuhan & Ekosistem",
      tpText: "Peserta didik dapat mengidentifikasi peran tumbuhan sebagai produsen utama dalam rantai makanan ekosistem lokal.",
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
    setActiveStep(5);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Header Bar */}
      <Header
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        identity={identity}
        onOpenIdentityModal={() => setIsIdentityModalOpen(true)}
        onQuickJumpRPM={handleQuickJumpRPM}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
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
          />
        )}

        {activeStep === 5 && (
          <Step5RPM
            atpList={atpList}
            activeCP={activeCP}
            identity={identity}
            onProceedToJurnal={() => setActiveStep(6)}
          />
        )}

        {activeStep === 6 && (
          <Step6Jurnal
            atpList={atpList}
            identity={identity}
          />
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
