import React, { useState } from "react";
import { ATPItem, SchoolIdentity, JurnalEntry, PresensiData } from "../types";
import { exportToWord, printDocument } from "../utils/exportDoc";
import { Sparkles, Newspaper, Plus, Search, Calendar, Filter, Download, Printer, Trash2, Edit3, CheckCircle2, RefreshCw, UserCheck } from "lucide-react";

interface Step6Props {
  atpList: ATPItem[];
  identity: SchoolIdentity;
}

export const Step6Jurnal: React.FC<Step6Props> = ({ atpList, identity }) => {
  const [jurnalList, setJurnalList] = useState<JurnalEntry[]>([
    {
      id: "jurnal-1",
      tanggal: new Date().toISOString().split("T")[0],
      jamKe: "1 - 2",
      mapel: "IPAS",
      kelasFase: "Kelas 4 / Fase B",
      materiPokok: atpList[0]?.materiTopik || "Sistem Organ Tubuh & Lingkungan",
      tpText: atpList[0]?.tpText || "[TP.1] Menganalisis bagian-bagian tubuh tumbuhan dan fungsinya dalam kehidupan sehari-hari.",
      ringkasanKegiatan: {
        pembukaan: "Menyapa siswa, berdoa bersama, dan apersepsi melalui pertanyaan pemantik mengenai bentuk daun.",
        inti: "Diskusi kelompok mengamati spesimen daun di kebun sekolah dan mempresentasikan hasilnya.",
        penutup: "Menyimpulkan fungsi fotosintesis dan melakukan refleksi singkat.",
      },
      refleksiKejadianHarian: "Siswa sangat antusias saat praktik langsung outdoor. 2 siswa memerlukan pendampingan fokus.",
      saranTindakLanjut: "Perlu penguatan materi melalui gambar visual pada pertemuan berikutnya.",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterMonth, setFilterMonth] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tanggal, setTanggal] = useState(new Date().toISOString().split("T")[0]);
  const [jamKe, setJamKe] = useState("1 - 2");
  const [mapel, setMapel] = useState("IPAS");
  const [kelasFase, setKelasFase] = useState("Kelas 4 / Fase B");
  const [materiPokok, setMateriPokok] = useState("");
  const [tpText, setTpText] = useState("");
  
  const [pembukaan, setPembukaan] = useState("");
  const [inti, setInti] = useState("");
  const [penutup, setPenutup] = useState("");
  
  const [refleksi, setRefleksi] = useState("");

  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Quick Pick from ATP
  const handleQuickPickATP = (atp: ATPItem) => {
    setMateriPokok(atp.materiTopik || "Materi Pelajaran");
    setTpText(`[${atp.tpKode || 'TP'}] ${atp.tpText}`);
  };

  // AI Assistant for Journal Entry
  const handleAiAssist = async () => {
    if (!materiPokok.trim() && !tpText.trim()) {
      alert("Pilih atau isi Materi Pokok / TP terlebih dahulu.");
      return;
    }
    setIsGeneratingAi(true);

    try {
      const res = await fetch("/api/generate-jurnal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tpText: `${materiPokok}: ${tpText}`,
          mapel,
          kelas: kelasFase,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        if (json.data.ringkasanKegiatan) {
          setPembukaan(json.data.ringkasanKegiatan.pembukaan || "");
          setInti(json.data.ringkasanKegiatan.inti || "");
          setPenutup(json.data.ringkasanKegiatan.penutup || "");
        }
        if (json.data.refleksiHarian) {
          setRefleksi(json.data.refleksiHarian);
        }
      }
    } catch (err) {
      console.error(err);
      alert("Gagal menggunakan asisten AI Jurnal.");
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Save Jurnal Entry
  const handleSaveJurnal = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setJurnalList((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                tanggal,
                jamKe,
                mapel,
                kelasFase,
                materiPokok: materiPokok || "Materi Pelajaran",
                tpText: tpText || "Tujuan Pembelajaran",
                ringkasanKegiatan: { pembukaan, inti, penutup },
                refleksiKejadianHarian: refleksi,
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      const newEntry: JurnalEntry = {
        id: `jurnal-${Date.now()}`,
        tanggal,
        jamKe,
        mapel,
        kelasFase,
        materiPokok: materiPokok || "Materi Pelajaran",
        tpText: tpText || "Tujuan Pembelajaran",
        ringkasanKegiatan: { pembukaan, inti, penutup },
        refleksiKejadianHarian: refleksi || "Pembelajaran berjalan lancar.",
      };
      setJurnalList((prev) => [newEntry, ...prev]);
    }

    // Reset fields
    setMateriPokok("");
    setTpText("");
    setPembukaan("");
    setInti("");
    setPenutup("");
    setRefleksi("");
  };

  // Start edit
  const handleStartEdit = (entry: JurnalEntry) => {
    setEditingId(entry.id);
    setTanggal(entry.tanggal);
    setJamKe(entry.jamKe);
    setMapel(entry.mapel);
    setKelasFase(entry.kelasFase);
    setMateriPokok(entry.materiPokok || entry.materiTp || "");
    setTpText(entry.tpText || entry.materiTp || "");
    setPembukaan(entry.ringkasanKegiatan.pembukaan);
    setInti(entry.ringkasanKegiatan.inti);
    setPenutup(entry.ringkasanKegiatan.penutup);
    setRefleksi(entry.refleksiKejadianHarian);
  };

  // Delete entry
  const handleDeleteEntry = (id: string) => {
    setJurnalList((prev) => prev.filter((item) => item.id !== id));
  };

  // Filtered List
  const filteredJurnal = jurnalList.filter((item) => {
    const combinedText = `${item.materiPokok || ""} ${item.tpText || ""} ${item.materiTp || ""}`;
    const matchQuery =
      combinedText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.mapel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.refleksiKejadianHarian.toLowerCase().includes(searchQuery.toLowerCase());

    const matchMonth = filterMonth ? item.tanggal.startsWith(filterMonth) : true;

    return matchQuery && matchMonth;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">
            <Newspaper className="w-3.5 h-3.5 text-emerald-700" />
            <span>Langkah 6: Jurnal Harian Mengajar Guru</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Catatan Pelaksanaan Pembelajaran Harian</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Mencatat pelaksanaan kelas, ringkasan kegiatan, presensi siswa, dan refleksi harian. Dilengkapi <strong>Asisten AI Jurnal</strong> dan fitur ekspor dokumen resmi ber-KOP Sekolah.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => exportToWord("jurnal-official-document", `Jurnal_Mengajar_${identity.tahunPelajaran.replace("/", "_")}.doc`)}
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor Word (.doc)</span>
          </button>

          <button
            onClick={() => printDocument("jurnal-official-document")}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </div>

      {/* Form Input Entry */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
            <Plus className="w-4 h-4 text-blue-600" />
            <span>{editingId ? "Edit Catatan Jurnal" : "Tambah Catatan Jurnal Mengajar Baru"}</span>
          </h3>

          {/* Quick Pick ATP */}
          {atpList.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-600">Pilih Cepat dari ATP:</span>
              <select
                onChange={(e) => {
                  const selectedIdx = Number(e.target.value);
                  if (atpList[selectedIdx]) handleQuickPickATP(atpList[selectedIdx]);
                }}
                className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 bg-slate-50 font-medium max-w-xs"
              >
                <option value="">-- Pilih Materi ATP --</option>
                {atpList.map((atp, idx) => (
                  <option key={atp.id} value={idx}>
                    [{atp.tpKode}] {atp.materiTopik}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <form onSubmit={handleSaveJurnal} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Tanggal</label>
              <input
                type="date"
                required
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Jam Ke-</label>
              <input
                type="text"
                required
                value={jamKe}
                onChange={(e) => setJamKe(e.target.value)}
                placeholder="Contoh: 1 - 2"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Mata Pelajaran</label>
              <input
                type="text"
                required
                value={mapel}
                onChange={(e) => setMapel(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Kelas / Fase</label>
              <input
                type="text"
                required
                value={kelasFase}
                onChange={(e) => setKelasFase(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Materi Pokok / Sub-Bab
              </label>
              <input
                type="text"
                required
                value={materiPokok}
                onChange={(e) => setMateriPokok(e.target.value)}
                placeholder="Contoh: Bagian-bagian Tubuh Tumbuhan & Fotosintesis"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Tujuan Pembelajaran (TP)
                </label>
                <button
                  type="button"
                  onClick={handleAiAssist}
                  disabled={isGeneratingAi}
                  className="text-[11px] font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-xs transition-all border border-amber-300 cursor-pointer"
                >
                  {isGeneratingAi ? <RefreshCw className="w-3 h-3 animate-spin text-slate-900" /> : <Sparkles className="w-3 h-3 text-slate-900 fill-current" />}
                  <span>Asisten AI Jurnal (Auto-Fill Kegiatan)</span>
                </button>
              </div>
              <input
                type="text"
                required
                value={tpText}
                onChange={(e) => setTpText(e.target.value)}
                placeholder="Contoh: [TP.1] Menganalisis fungsi organ daun dan fotosintesis..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>
          </div>

          {/* Ringkasan Kegiatan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Pembukaan</label>
              <textarea
                rows={2}
                value={pembukaan}
                onChange={(e) => setPembukaan(e.target.value)}
                placeholder="Apersepsi, salam, apersepsi..."
                className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Kegiatan Inti</label>
              <textarea
                rows={2}
                value={inti}
                onChange={(e) => setInti(e.target.value)}
                placeholder="Diskusi kelompok, eksplorasi..."
                className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Penutup & Refleksi</label>
              <textarea
                rows={2}
                value={penutup}
                onChange={(e) => setPenutup(e.target.value)}
                placeholder="Kesimpulan, asesmen..."
                className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 bg-white"
              />
            </div>
          </div>

          {/* Refleksi Kejadian Harian */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Catatan Refleksi Kejadian Harian
            </label>
            <textarea
              rows={2}
              value={refleksi}
              onChange={(e) => setRefleksi(e.target.value)}
              placeholder="Kejadian penting, respon siswa, tindak lanjut..."
              className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 bg-white"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            {editingId && (
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2 rounded-xl shadow transition-all"
            >
              {editingId ? "Simpan Perubahan Jurnal" : "Simpan Catatan Jurnal"}
            </button>
          </div>
        </form>
      </div>

      {/* Filter & History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-teal-600" />
            <span>Riwayat Jurnal Harian Mengajar ({filteredJurnal.length} Catatan)</span>
          </h3>

          {/* Search & Month Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari materi / kata kunci..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-slate-50 w-48"
              />
            </div>

            <input
              type="month"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="px-2 py-1.5 text-xs rounded-lg border border-slate-300 bg-slate-50"
            />
          </div>
        </div>

        {/* Official Printable Table */}
        <div id="jurnal-official-document" className="bg-white p-4 font-sans text-slate-900 space-y-6">
          {/* Header Kop */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              JURNAL HARIAN MENGAJAR GURU
            </h2>
            <h3 className="text-sm font-semibold text-slate-800">
              KURIKULUM MERDEKA {identity.tahunPelajaran.toUpperCase()}
            </h3>
            <p className="text-xs font-bold text-slate-700">{identity.satuanPendidikan}</p>
          </div>

          {/* Identity */}
          <table className="w-full text-xs mb-4 border-none">
            <tbody>
              <tr>
                <td className="font-bold py-1 w-36">Satuan Pendidikan</td>
                <td className="py-1">: {identity.satuanPendidikan}</td>
                <td className="font-bold py-1 w-32">Tahun Pelajaran</td>
                <td className="py-1">: {identity.tahunPelajaran}</td>
              </tr>
              <tr>
                <td className="font-bold py-1">Nama Guru</td>
                <td className="py-1">: {identity.namaGuru}</td>
                <td className="font-bold py-1">Semester</td>
                <td className="py-1">: {identity.semester}</td>
              </tr>
            </tbody>
          </table>

          {/* Table Content */}
          <table className="w-full text-xs border-collapse border border-slate-900">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-900">
                <th className="border border-slate-900 p-2 text-center w-8">No</th>
                <th className="border border-slate-900 p-2 text-center w-24">Tanggal / Jam</th>
                <th className="border border-slate-900 p-2 text-left w-24">Mapel & Kelas</th>
                <th className="border border-slate-900 p-2 text-left w-32">Materi Pokok</th>
                <th className="border border-slate-900 p-2 text-left">Tujuan Pembelajaran (TP)</th>
                <th className="border border-slate-900 p-2 text-left">Ringkasan Kegiatan (Awal - Inti - Penutup)</th>
                <th className="border border-slate-900 p-2 text-left w-36">Refleksi Kejadian</th>
                <th className="border border-slate-900 p-2 text-center w-24">Paraf / Tanda Tangan</th>
              </tr>
            </thead>
            <tbody>
              {filteredJurnal.map((item, idx) => (
                <tr key={item.id} className="border-b border-slate-800">
                  <td className="border border-slate-800 p-2 text-center font-bold">{idx + 1}</td>
                  <td className="border border-slate-800 p-2 text-center font-medium">
                    <div>{item.tanggal}</div>
                    <div className="text-[10px] text-slate-600">Jam: {item.jamKe}</div>
                  </td>
                  <td className="border border-slate-800 p-2 font-bold">
                    <div>{item.mapel}</div>
                    <div className="text-[10px] font-normal text-slate-600">{item.kelasFase}</div>
                  </td>
                  <td className="border border-slate-800 p-2 font-semibold text-slate-900">
                    {item.materiPokok || item.materiTp || "Materi Pelajaran"}
                  </td>
                  <td className="border border-slate-800 p-2 font-medium">
                    {item.tpText || item.materiTp || "Tujuan Pembelajaran"}
                  </td>
                  <td className="border border-slate-800 p-2 leading-relaxed text-[11px]">
                    <div><strong>Awal:</strong> {item.ringkasanKegiatan.pembukaan}</div>
                    <div><strong>Inti:</strong> {item.ringkasanKegiatan.inti}</div>
                    <div><strong>Akhir:</strong> {item.ringkasanKegiatan.penutup}</div>
                  </td>
                  <td className="border border-slate-800 p-2 italic text-[11px]">{item.refleksiKejadianHarian}</td>
                  <td className="border border-slate-800 p-2 text-center align-middle">
                    <div className="flex flex-col items-center justify-center py-1">
                      <div className="w-14 h-7 border-b border-dashed border-slate-400 mb-0.5"></div>
                      <span className="text-[9px] text-slate-500 font-medium">(Paraf Guru)</span>
                    </div>
                    <div className="no-print mt-1 pt-1 border-t border-slate-200 flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleStartEdit(item)}
                        className="p-1 text-slate-500 hover:text-blue-600 rounded cursor-pointer"
                        title="Edit"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteEntry(item.id)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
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
      </div>
    </div>
  );
};
