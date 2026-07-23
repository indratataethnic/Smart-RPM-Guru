import React, { useState, useEffect } from "react";
import { ATPItem, CPData, SchoolIdentity, RPMData, DimensiProfil } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, BookOpen, Download, Printer, ArrowRight, RefreshCw, CheckCircle2, ShieldCheck, Heart, Users, Brain, Lightbulb, Compass, UserCheck, Activity, MessageSquare } from "lucide-react";

interface Step5Props {
  atpList: ATPItem[];
  activeCP: CPData | null;
  identity: SchoolIdentity;
  initialKarakteristikMurid?: string;
  selectedDimensi?: DimensiProfil[];
  selectedPendekatan?: string[];
  selectedMetode?: string[];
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

export const Step5RPM: React.FC<Step5Props> = ({
  atpList,
  activeCP,
  identity,
  initialKarakteristikMurid,
  selectedDimensi,
  selectedPendekatan,
  selectedMetode,
  onProceedToJurnal,
}) => {
  const [selectedAtpIndex, setSelectedAtpIndex] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);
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

  const [rpmData, setRpmData] = useState<RPMData | null>(null);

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
          alokasiWaktu: activeAtp?.alokasiWaktu || "2 x 35 Menit",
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
      }
    } catch (err) {
      console.error(err);
      // Fallback structured RPM object
      setRpmData({
        identitas: {
          satuanPendidikan: identity.satuanPendidikan,
          mapel: activeCP?.mapel || "IPAS",
          kelasFase: `${activeCP?.kelas || "Kelas 4"} / ${activeCP?.fase || "Fase B"}`,
          alokasiWaktu: activeAtp?.alokasiWaktu || "2 x 35 Menit",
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
              "Eksplorasi Konsep (Memahami): Mengamati tayangan dan membaca materi.",
              "Praktik Kolaboratif (Mengaplikasikan): Diskusi kelompok dan lembar kerja.",
              "Presentasi Karya (Komunikasi): Menjelaskan hasil temuan di depan kelas."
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
      });
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (activeAtp) {
      handleGenerateRPM();
    }
  }, [selectedAtpIndex, atpList]);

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-slate-100 pb-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Pilih Tujuan Pembelajaran (TP) Acuan:
            </label>
            <select
              value={selectedAtpIndex}
              onChange={(e) => setSelectedAtpIndex(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 font-medium"
            >
              {atpList.map((atp, idx) => (
                <option key={atp.id} value={idx}>
                  [{atp.tpKode}] - {atp.materiTopik}
                </option>
              ))}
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
        <div className="flex justify-end space-x-2">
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
                      <td className="border border-slate-900 p-2">{rpmData.identitas.kelasFase}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Mata Pelajaran</td>
                      <td className="border border-slate-900 p-2">{rpmData.identitas.mapel}</td>
                      <td className="border border-slate-900 p-2 font-bold">Alokasi Waktu</td>
                      <td className="border border-slate-900 p-2">{rpmData.identitas.alokasiWaktu}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Capaian Pembelajaran (CP)</td>
                      <td colSpan={3} className="border border-slate-900 p-2">{rpmData.identitas.cp}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Tujuan Pembelajaran (TP)</td>
                      <td colSpan={3} className="border border-slate-900 p-2 font-bold text-blue-900">{rpmData.identitas.tp}</td>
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
                      <td className="border border-slate-900 p-2">{rpmData.pengalamanBelajarMendalam.memahami}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold bg-amber-50/80">Mengaplikasikan (Applying)</td>
                      <td className="border border-slate-900 p-2">{rpmData.pengalamanBelajarMendalam.mengaplikasikan}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold bg-amber-50/80">Merefleksikan (Reflecting)</td>
                      <td className="border border-slate-900 p-2">{rpmData.pengalamanBelajarMendalam.merefleksikan}</td>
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
                      <td className="border border-slate-900 p-2">{rpmData.desainPembelajaran.kemitraanBelajar || "Diskusi kelompok sebaya (peer learning) dan umpan balik antar kelompok."}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold bg-slate-50">Lingkungan Belajar</td>
                      <td className="border border-slate-900 p-2">{rpmData.desainPembelajaran.lingkunganBelajar || "Ruang kelas fleksibel dan kondusif yang mendukung interaksi aktif."}</td>
                    </tr>
                    <tr>
                      <td colSpan={2} className="border border-slate-900 p-2 font-bold">Pemanfaatan Teknologi Digital</td>
                      <td className="border border-slate-900 p-2">{rpmData.desainPembelajaran.pemanfaatanTeknologiDigital || "Penggunaan media presentasi visual, video edukasi, dan kuis interaktif digital."}</td>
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
                  <ul className="list-disc pl-5 space-y-1">
                    {rpmData.tahapanPembelajaran.pembukaan.langkah.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>

                {/* Inti */}
                <div className="border border-slate-900 p-3 space-y-1">
                  <div className="font-bold text-xs underline text-amber-900">
                    B. Kegiatan Inti — [{rpmData.tahapanPembelajaran.inti.labelPrinsipMendalam}]
                  </div>
                  <ul className="list-disc pl-5 space-y-1">
                    {rpmData.tahapanPembelajaran.inti.langkah.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>

                {/* Penutup / Refleksi */}
                <div className="border border-slate-900 p-3 space-y-1">
                  <div className="font-bold text-xs underline text-amber-900">
                    C. Penutup & Refleksi — [{rpmData.tahapanPembelajaran.penutup.labelPrinsipMendalam}]
                  </div>
                  <ul className="list-disc pl-5 space-y-1">
                    {rpmData.tahapanPembelajaran.penutup.langkah.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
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
                      <td className="border border-slate-900 p-2">{rpmData.asesmen.diagnostik}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Asesmen Formatif</td>
                      <td className="border border-slate-900 p-2">{rpmData.asesmen.formatif}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Asesmen Sumatif</td>
                      <td className="border border-slate-900 p-2">{rpmData.asesmen.sumatif}</td>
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
                      <td className="border border-slate-900 p-2">{rpmData.refleksiGuruDanMurid.refleksiGuru}</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-900 p-2 font-bold">Refleksi Murid</td>
                      <td className="border border-slate-900 p-2">{rpmData.refleksiGuruDanMurid.refleksiMurid}</td>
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

        {/* Proceed to Step 6 */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onProceedToJurnal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 transition-all"
          >
            <span>Lanjut ke Langkah 6: 📖 Jurnal Harian Mengajar Guru</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
