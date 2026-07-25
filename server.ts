import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper to instantiate Gemini client
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Call Gemini with model fallback and error catching
async function callGemini(prompt: string, schema?: any): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const ai = getGenAI();
  const modelsToTry = ["gemini-3.6-flash", "gemini-flash-latest"];

  for (const model of modelsToTry) {
    try {
      const config: any = { responseMimeType: "application/json" };
      if (schema) config.responseSchema = schema;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config,
      });

      if (response.text) {
        return response.text;
      }
    } catch (err: any) {
      const isQuotaError = err?.status === "RESOURCE_EXHAUSTED" || err?.code === 429 || (err?.message && err.message.includes("429"));
      if (isQuotaError) {
        console.log(`[Info] Gemini API model ${model} quota limit reached. Using smart fallback generator.`);
      } else {
        console.log(`[Info] Gemini API model ${model} unavailable (${err?.message || "Error"}), using fallback handling.`);
      }
    }
  }

  return null;
}

// 1. Generate TP Endpoint (1 Full Academic Year: Semester 1 & Semester 2 grouped into BABs with >= 4 TPs per BAB)
app.post("/api/generate-tp", async (req, res) => {
  const { cpText, mapel, jenjang, fase, elemen, kelasTarget } = req.body;

  try {
    const prompt = `
Anda adalah pakar Kurikulum Merdeka Indonesia dan pengembang Rencana Pembelajaran Mendalam (RPM).
Tugas Anda adalah menganalisis Capaian Pembelajaran (CP) dan ELEMEN untuk mata pelajaran ${mapel || "Mata Pelajaran"} pada ${fase || "Fase B"} untuk **1 TAHUN PELAJARAN UTUH (SEMESTER 1 DAN SEMESTER 2)** di **${kelasTarget || "Kelas Target"}**.

PETUNJUK UTAMA KELOMPOK BAB DAN TUJUAN PEMBELAJARAN (TP):
1. Kelompokkan seluruh materi CP menjadi beberapa **BAB / MODUL PEMBELAJARAN** utama (misal: "BAB 1: Konsep & Bilangan", "BAB 2: Geometri & Pengukuran", "BAB 3: Aljabar & Data", dst).
2. **SETIAP BAB HARUS MEMILIKI MINIMAL 4 TUJUAN PEMBELAJARAN (TP)** (4 hingga 6 TP per BAB) untuk menjamin kedalaman indikator pembelajaran bertahap (Pemahaman dasar, Analisis, Aplikasi/Praktik, hingga Solusi Masalah/Evaluasi).
3. Bagikan BAB secara terstruktur untuk Semester 1 (Ganjil) dan Semester 2 (Genap). Hasilkan total 2 hingga 4 BAB (Total minimal 8-16 TP).

Informasi Input:
- Jenjang / Fase: ${jenjang || "SD"} / ${fase || "Fase B"}
- Kelas Target yang Diminta: ${kelasTarget || "Semua Kelas"}
- Mata Pelajaran: ${mapel || "Umum"}
- Elemen CP yang Diakumulasi: ${elemen || "Semua Elemen"}
- Teks Capaian Pembelajaran (CP Lengkap): "${cpText}"

Ketentuan Hasil Output:
Setiap Tujuan Pembelajaran (TP) dalam array JSON harus mencakup:
1. 'bab': Nama Bab Pembelajaran (contoh: "BAB 1: Bilangan Cacah & Operasi Hitung", "BAB 2: Pengukuran & Geometri", dst)
2. 'kode': kode unik TP (contoh: "TP.1.1.1", "TP.1.1.2", "TP.1.1.3", "TP.1.1.4", "TP.2.1.1", dst. Di mana digit pertama menunjukkan Semester)
3. 'semester': angka 1 atau 2 (1 untuk Semester 1, 2 untuk Semester 2)
4. 'kelasTarget': nama kelas target (contoh: "${kelasTarget || "Kelas 3"}")
5. 'lingkupMateri': sub-topik / materi spesifik dari TP
6. 'tpText': kalimat Tujuan Pembelajaran yang jelas mengacu pada taksonomi Bloom
7. 'dimensiProfil': array nama dimensi Profil Lulusan yang relevan dari 8 dimensi (Keimanan dan ketakwaan, Kewargaan, Penalaran kritis, Kreativitas, Kolaborasi, Kemandirian, Kesehatan, Komunikasi)
8. 'alokasiWaktu': perkiraan alokasi jam pelajaran (JP), contoh: "4 JP", "6 JP"

Hasilkan dalam format JSON array terstruktur.
`;

    const schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          bab: { type: Type.STRING },
          kode: { type: Type.STRING },
          semester: { type: Type.INTEGER, description: "1 untuk Semester 1, 2 untuk Semester 2" },
          kelasTarget: { type: Type.STRING },
          lingkupMateri: { type: Type.STRING },
          tpText: { type: Type.STRING },
          dimensiProfil: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          alokasiWaktu: { type: Type.STRING },
        },
        required: ["bab", "kode", "semester", "lingkupMateri", "tpText", "dimensiProfil", "alokasiWaktu"],
      },
    };

    const rawText = await callGemini(prompt, schema);
    if (rawText) {
      const data = JSON.parse(rawText);
      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-tp, using fallback generator:", err);
  }

  // Smart Fallback Generator for 1 Full Academic Year (Structured in BABs with >= 4 TPs per BAB)
  const defaultSubject = mapel || "Mata Pelajaran";
  const targetK = kelasTarget || "Kelas Target";
  const cleanCp = (cpText || "").trim();

  const data = [
    // --- SEMESTER 1 - BAB 1 (4 TPs) ---
    {
      bab: `BAB 1: Pemahaman Konsep Dasar ${defaultSubject}`,
      kode: "TP.1.1.1",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Identifikasi & Karakteristik ${defaultSubject}`,
      tpText: `Peserta didik mampu mengidentifikasi dan mendeskripsikan elemen dasar ${defaultSubject} pada ${targetK} Semester 1 melalui pengamatan langsung.`,
      dimensiProfil: ["Penalaran kritis", "Kemandirian"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 1: Pemahaman Konsep Dasar ${defaultSubject}`,
      kode: "TP.1.1.2",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Klasifikasi & Hubungan Antar Unsur`,
      tpText: `Peserta didik mampu mengklasifikasikan dan mengelompokkan materi ${defaultSubject} berdasarkan ciri dan prinsip dasarnya.`,
      dimensiProfil: ["Penalaran kritis", "Kolaborasi"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 1: Pemahaman Konsep Dasar ${defaultSubject}`,
      kode: "TP.1.1.3",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Simulasi & Analisis Pola Sederhana`,
      tpText: `Peserta didik mampu memodelkan dan menganalisis pola atau hubungan antar komponen ${defaultSubject} secara runut.`,
      dimensiProfil: ["Penalaran kritis", "Kreativitas"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 1: Pemahaman Konsep Dasar ${defaultSubject}`,
      kode: "TP.1.1.4",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Aplikasi Harian & Penyelesaian Masalah BAB 1`,
      tpText: `Peserta didik mampu menerapkan pemahaman konsep BAB 1 ${defaultSubject} untuk memecahkan soal cerita atau situasi nyata harian.`,
      dimensiProfil: ["Kemandirian", "Komunikasi"],
      alokasiWaktu: "4 JP",
    },

    // --- SEMESTER 1 - BAB 2 (4 TPs) ---
    {
      bab: `BAB 2: Penerapan & Eksperimentasi ${defaultSubject}`,
      kode: "TP.1.2.1",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Eksplorasi Prosedur & Pengukuran ${defaultSubject}`,
      tpText: `Peserta didik mampu menjelaskan langkah kerja dan prosedur sistematis dalam pembelajaran ${defaultSubject} di ${targetK}.`,
      dimensiProfil: ["Kemandirian", "Penalaran kritis"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 2: Penerapan & Eksperimentasi ${defaultSubject}`,
      kode: "TP.1.2.2",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Praktik Kelompok & Observasi Lapangan`,
      tpText: `Peserta didik mampu melakukan percobaan atau observasi kelompok terkait materi BAB 2 ${defaultSubject} secara aktif.`,
      dimensiProfil: ["Kolaborasi", "Komunikasi"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 2: Penerapan & Eksperimentasi ${defaultSubject}`,
      kode: "TP.1.2.3",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Penyajian Data & Diskusi Hasil`,
      tpText: `Peserta didik mampu menyajikan hasil data pengamatan BAB 2 dalam bentuk tabel, grafik, atau paparan lisan.`,
      dimensiProfil: ["Komunikasi", "Kreativitas"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 2: Penerapan & Eksperimentasi ${defaultSubject}`,
      kode: "TP.1.2.4",
      semester: 1,
      kelasTarget: targetK,
      lingkupMateri: `Evaluasi & Refleksi Pertengahan Tahun`,
      tpText: `Peserta didik mampu mengevaluasi efektivitas solusi yang dihasilkan dan melakukan refleksi diri atas capaian Semester 1.`,
      dimensiProfil: ["Kemandirian", "Keimanan dan ketakwaan"],
      alokasiWaktu: "4 JP",
    },

    // --- SEMESTER 2 - BAB 3 (4 TPs) ---
    {
      bab: `BAB 3: Pendalaman & Pemecahan Masalah Kompleks ${defaultSubject}`,
      kode: "TP.2.3.1",
      semester: 2,
      kelasTarget: targetK,
      lingkupMateri: `Analisis Lanjutan ${defaultSubject} Semester 2`,
      tpText: `Peserta didik mampu menganalisis permasalahan kompleks terkait materi ${defaultSubject} pada ${targetK} Semester 2.`,
      dimensiProfil: ["Penalaran kritis", "Kreativitas"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 3: Pendalaman & Pemecahan Masalah Kompleks ${defaultSubject}`,
      kode: "TP.2.3.2",
      semester: 2,
      kelasTarget: targetK,
      lingkupMateri: `Desain Solusi & Inovasi Karya`,
      tpText: `Peserta didik mampu merancang gagasan inovatif atau karya kreatif untuk menyelesaikan kasus nyata ${defaultSubject}.`,
      dimensiProfil: ["Kreativitas", "Kolaborasi"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 3: Pendalaman & Pemecahan Masalah Kompleks ${defaultSubject}`,
      kode: "TP.2.3.3",
      semester: 2,
      kelasTarget: targetK,
      lingkupMateri: `Uji Coba & Refleksi Solusi`,
      tpText: `Peserta didik mampu menguji coba karya atau strategi pemecahan masalah serta merevisi berdasarkan umpan balik.`,
      dimensiProfil: ["Penalaran kritis", "Kemandirian"],
      alokasiWaktu: "4 JP",
    },
    {
      bab: `BAB 3: Pendalaman & Pemecahan Masalah Kompleks ${defaultSubject}`,
      kode: "TP.2.3.4",
      semester: 2,
      kelasTarget: targetK,
      lingkupMateri: `Aksi Nyata & Komitmen Lulusan`,
      tpText: `Peserta didik mampu mengomunikasikan hasil aksi nyata pembelajaran 1 tahun utuh serta menerapkan nilai kewargaan dan kesehatan.`,
      dimensiProfil: ["Kewargaan", "Komunikasi", "Kesehatan"],
      alokasiWaktu: "4 JP",
    },
  ];

  return res.json({ success: true, data, fallback: true });
});

// 2. Generate ATP Endpoint
app.post("/api/generate-atp", async (req, res) => {
  const { tpList, mapel, jenjang, fase } = req.body;

  try {
    const prompt = `
Anda adalah ahli penyusunan Alur Tujuan Pembelajaran (ATP) Kurikulum Merdeka.
Susunlah daftar Tujuan Pembelajaran (TP) berikut menjadi Alur Tujuan Pembelajaran (ATP) yang sistematis, logis dari yang paling mendasar ke kompleks.

Mata Pelajaran: ${mapel}
Jenjang/Fase: ${jenjang} / ${fase}
Daftar TP Input: ${JSON.stringify(tpList)}

Format output berupa array JSON object dengan properti:
- id: string
- urutan: number
- elemen: string
- cpText: string
- tpText: string
- materiTopik: string
- atpDeskripsi: string (penjelasan alur/keterkaitan)
- alokasiWaktu: string (misal "6 JP")
- semester: number (1 atau 2)
`;

    const schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          urutan: { type: Type.INTEGER },
          elemen: { type: Type.STRING },
          cpText: { type: Type.STRING },
          tpText: { type: Type.STRING },
          materiTopik: { type: Type.STRING },
          atpDeskripsi: { type: Type.STRING },
          alokasiWaktu: { type: Type.STRING },
          semester: { type: Type.INTEGER },
        },
        required: ["urutan", "elemen", "tpText", "materiTopik", "atpDeskripsi", "alokasiWaktu", "semester"],
      },
    };

    const rawText = await callGemini(prompt, schema);
    if (rawText) {
      const data = JSON.parse(rawText);
      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-atp, using fallback generator:", err);
  }

  // Fallback ATP
  const inputList = Array.isArray(tpList) ? tpList : [];
  const data = inputList.map((tp: any, idx: number) => ({
    id: `atp-auto-${Date.now()}-${idx}`,
    urutan: idx + 1,
    elemen: tp.elemen || mapel || "Utama",
    cpText: tp.cpText || "Capaian Pembelajaran terstruktur",
    tpKode: tp.kode || `TP.${idx + 1}`,
    tpText: tp.tpText || `Tujuan Pembelajaran ${idx + 1}`,
    materiTopik: tp.lingkupMateri || `Topik ${idx + 1}`,
    atpDeskripsi: `Alur ${idx + 1}: Penguatan pemahaman dari tingkat pemahaman hingga aplikasi nyata.`,
    alokasiWaktu: tp.alokasiWaktu || "4 JP",
    semester: idx < Math.ceil(inputList.length / 2) ? 1 : 2,
  }));

  return res.json({ success: true, data, fallback: true });
});

// 3. Generate Prota & Promes
app.post("/api/generate-prota-promes", async (req, res) => {
  const { atpList, totalHariEfektifS1, totalHariEfektifS2 } = req.body;

  try {
    const prompt = `
Susun Program Tahunan (Prota) dan Program Semester (Promes) berdasarkan daftar ATP dan alokasi hari efektif sekolah (Semester 1: ${totalHariEfektifS1 || 18} minggu efektif, Semester 2: ${totalHariEfektifS2 || 16} minggu efektif).

Daftar ATP: ${JSON.stringify(atpList)}

Berikan response JSON:
{
  "protaSummary": "ringkasan pembagian alokasi waktu tahunan",
  "semester1": [
    { "bulan": "Juli", "mingguKe": 1, "materi": "...", "tpKode": "...", "jp": 2, "keterangan": "..." }
  ],
  "semester2": [
    { "bulan": "Januari", "mingguKe": 1, "materi": "...", "tpKode": "...", "jp": 2, "keterangan": "..." }
  ]
}
`;

    const rawText = await callGemini(prompt);
    if (rawText) {
      const data = JSON.parse(rawText);
      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-prota-promes, using fallback:", err);
  }

  const BULAN_S1 = ["Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const BULAN_S2 = ["Januari", "Februari", "Maret", "April", "Mei", "Juni"];
  const list = Array.isArray(atpList) ? atpList : [];

  const s1 = list.filter((a: any) => a.semester === 1 || !a.semester).map((a: any, i: number) => ({
    bulan: BULAN_S1[i % BULAN_S1.length],
    mingguKe: (i % 4) + 1,
    materi: a.materiTopik || a.tpText || "Materi Semester 1",
    tpKode: a.tpKode || `TP.${i + 1}`,
    jp: 4,
    keterangan: "Tatap Muka & Asesmen Formatif",
  }));

  const s2 = list.filter((a: any) => a.semester === 2).map((a: any, i: number) => ({
    bulan: BULAN_S2[i % BULAN_S2.length],
    mingguKe: (i % 4) + 1,
    materi: a.materiTopik || a.tpText || "Materi Semester 2",
    tpKode: a.tpKode || `TP.${i + 1}`,
    jp: 4,
    keterangan: "Tatap Muka & Asesmen Formatif",
  }));

  return res.json({
    success: true,
    data: {
      protaSummary: "Alokasi waktu terdistribusi secara proporsional sesuai kalender pendidikan.",
      semester1: s1.length > 0 ? s1 : [{ bulan: "Juli", mingguKe: 1, materi: "Pengenalan Konsep", tpKode: "TP.1", jp: 4, keterangan: "Tatap Muka" }],
      semester2: s2.length > 0 ? s2 : [{ bulan: "Januari", mingguKe: 1, materi: "Pendalaman Konsep", tpKode: "TP.2", jp: 4, keterangan: "Tatap Muka" }],
    },
    fallback: true,
  });
});

// 4. Generate KKTP
app.post("/api/generate-kktp", async (req, res) => {
  const { tpText, materi, jenjang, fase } = req.body;

  try {
    const prompt = `
Buatkan Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) untuk Kurikulum Merdeka.
Mata Pelajaran/Jenjang: ${jenjang} (${fase})
Tujuan Pembelajaran (TP): "${tpText}"
Materi/Topik: "${materi}"

Output JSON harus memiliki format:
{
  "deskripsiSikapKinerja": "deskripsi umum ketercapaian",
  "rubrik": [
    {
      "aspek": "Pemahaman Konsep",
      "perluBimbingan": "Deskripsi siswa belum mencapai...",
      "cukup": "Deskripsi siswa cukup mencapai...",
      "baik": "Deskripsi siswa mencapai dengan baik...",
      "sangatBaik": "Deskripsi siswa mencapai di atas standar..."
    }
  ],
  "intervalNilai": [
    { "rentang": "0 - 60%", "kategori": "Perlu Bimbingan / Remedial Seluruh Bagian" },
    { "rentang": "61 - 74%", "kategori": "Cukup / Remedial Bagian Yang Diperlukan" },
    { "rentang": "75 - 88%", "kategori": "Baik / Sudah Mencapai Ketuntasan" },
    { "rentang": "89 - 100%", "kategori": "Sangat Baik / Pengayaan" }
  ]
}
`;

    const rawText = await callGemini(prompt);
    if (rawText) {
      const data = JSON.parse(rawText);
      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-kktp, using fallback:", err);
  }

  return res.json({
    success: true,
    data: {
      tpText: tpText || "Tujuan Pembelajaran Utuh",
      materi: materi || "Lingkup Materi",
      deskripsiSikapKinerja: "Siswa mampu menunjukkan ketuntasan pemahaman dan aplikasi materi sesuai indikator.",
      rubrik: [
        {
          aspek: "Pemahaman Konsep Utama",
          perluBimbingan: "Belum mampu menjelaskan konsep dasar dan memerlukan bimbingan intensif.",
          cukup: "Mampu menjelaskan sebagian konsep dasar dengan bantuan minimal.",
          baik: "Memahami dan mampu menjelaskan seluruh konsep dasar secara mandiri.",
          sangatBaik: "Menguasai konsep secara komprehensif dan mampu menghubungkannya dengan konteks nyata.",
        },
        {
          aspek: "Penerapan & Keterampilan Praktis",
          perluBimbingan: "Belum mampu menyelesaikan tugas praktik secara mandiri.",
          cukup: "Mampu menyelesaikan tugas praktik sederhana dengan panduan.",
          baik: "Mampu menyelesaikan seluruh tugas praktik secara mandiri dan sistematis.",
          sangatBaik: "Mampu merancang gagasan kreatif dan menyelesaikan studi kasus kompleks.",
        },
      ],
      intervalNilai: [
        { rentang: "0 - 60%", kategori: "Perlu Bimbingan (Remedial Seluruh Bagian)" },
        { rentang: "61 - 74%", kategori: "Cukup (Remedial Pada Bagian Yang Belum Tuntas)" },
        { rentang: "75 - 88%", kategori: "Baik (Sudah Mencapai Ketuntasan Standard)" },
        { rentang: "89 - 100%", kategori: "Sangat Baik (Tuntas & Diberikan Pengayaan)" },
      ],
    },
    fallback: true,
  });
});

// 5. Generate Full RPM (Rencana Pembelajaran Mendalam)
app.post("/api/generate-rpm", async (req, res) => {
  const {
    satuanPendidikan,
    mapel,
    kelasFase,
    alokasiWaktu,
    jumlahPertemuan,
    cpText,
    tpText,
    karakteristikMurid,
    karakteristikMateri,
    dimensiProfilSelected,
    pendekatan,
    metode,
  } = req.body;

  const numMeetings = jumlahPertemuan || "2 Pertemuan";

  try {
    const prompt = `
Anda adalah konsultan pendidikan Kurikulum Merdeka nasional yang ahli dalam merancang Rencana Pembelajaran Mendalam (RPM).
Buatkan dokumen modul RPM lengkap dan sangat detail berdasarkan input berikut:

IDENTITAS & CONTEXT:
- Satuan Pendidikan: ${satuanPendidikan || "SD Negeri Pembina"}
- Mata Pelajaran: ${mapel || "IPAS"}
- Kelas / Fase: ${kelasFase || "Kelas 4 / Fase B"}
- Alokasi Waktu Total: ${alokasiWaktu || "4 x 35 Menit"}
- Target Skenario / Jumlah Pertemuan: "${numMeetings}"
- Capaian Pembelajaran (CP): "${cpText}"
- Tujuan Pembelajaran (TP): "${tpText}"
- Dimensi Profil Lulusan dipilih: ${JSON.stringify(dimensiProfilSelected || [])}
- Pendekatan Pembelajaran: ${JSON.stringify(pendekatan || [])}
- Metode Pembelajaran: ${JSON.stringify(metode || [])}
- Karakteristik Murid: "${karakteristikMurid || "Gaya belajar beragam (visual, kinestetik)"}"
- Karakteristik Materi: "${karakteristikMateri || "Konseptual dan kontekstual"}"

Komponen RPM yang WAJIB ada di response JSON:
1. identitas: { satuanPendidikan, mapel, kelasFase, alokasiWaktu, cp, tp }
2. dimensiProfilLulusan: array dari 8 dimensi beserta catatan integrasinya
3. identifikasiPembelajaran: { karakteristikMurid, karakteristikMateri }
4. pengalamanBelajarMendalam: { memahami, mengaplikasikan, merefleksikan }
5. desainPembelajaran: { praktikPedagogis, kemitraanBelajar, lingkunganBelajar, pemanfaatanTeknologiDigital }
6. tahapanPembelajaran:
   - pembukaan: {
       langkah: [3-4 aktivitas: Salam, doa berkesadaran, pengondisian fisik/mental, apersepsi interaktif kontekstual, dan penjelasan TP],
       labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Pengondisian Berkesadaran (Mindful Learning), Motivasi & Apersepsi Bermakna"
     }
   - inti: {
        langkah: [ARRAY BERISI LANGKAH KEGIATAN PEMBELAJARAN LENGKAP & RUNTUT PER PERTEMUAN/SESI (${numMeetings}).
          ATURAN KUNCI WAJIB:
          - SETIAP PERTEMUAN (Pertemuan 1, Pertemuan 2, Pertemuan 3, dst) WAJIB MEMILIKI STRUKTUR LENGKAP DARI AWAL SAMPAI AKHIR:
            1) KEGIATAN AWAL / PENDAHULUAN (Salam, doa berkesadaran, pengondisian, apersepsi interaktif & penyampaian tujuan sesi)
            2) KEGIATAN INTI (Orientasi masalah, eksplorasi, diskusi kelompok berdiferensiasi, pengerjaan LPD, dan konstruksi karya/solusi)
            3) KEGIATAN PENUTUP (Refleksi sesi, kesimpulan bersama, asesmen formatif/umpan balik singkat, doa & penutup sesi)

          FORMAT HEADER & SUB-HEADER WAJIB PER SESI:
          "=== PERTEMUAN 1 (Sesi 1 / Hari Ke-1) - Fokus: [Sub-Topik / Tahap Eksplorasi Konsep Awal] ===",
          "🚀 [KEGIATAN AWAL / PENDAHULUAN SESI 1]",
          "1. Salam, Doa & Pengondisian: Guru menyapa, memandu doa berkesadaran (Mindful Learning), dan mengecek kesiapan murid.",
          "2. Apersepsi & Pertanyaan Pemantik: Guru menyajikan stimulasi nyata dan pertanyaan pemantik awal.",
          "3. Penyampaian Tujuan Sesi 1: Guru menyampaikan target pembelajaran yang akan dicapai pada Sesi 1.",
          "💡 [KEGIATAN INTI SESI 1]",
          "4. Orientasi Masalah & Diskusi Kelompok: Guru memfasilitasi pembentukan kelompok berdiferensiasi dan membagikan LPD.",
          "5. Eksplorasi Hands-On & Pengumpulan Data: Murid melakukan penyelidikan langsung dan mencatat hasil temuan pada LPD.",
          "6. Analisis Kritis & Penarikan Kesimpulan Awal: Murid berdiskusi mengolah data hasil pengamatan.",
          "🏁 [KEGIATAN PENUTUP SESI 1]",
          "7. Refleksi & Kesimpulan Sesi 1: Guru dan murid menyimpulkan konsep utama Sesi 1.",
          "8. Umpan Balik & Doa Penutup Sesi 1: Guru memberikan apresiasi, info singkat untuk Sesi 2, lalu berdoa dan salam.",

          "=== PERTEMUAN 2 (Sesi 2 / Hari Ke-2) - Fokus: [Sub-Topik / Tahap Pendalaman, Karya & Presentasi] ===",
          "🚀 [KEGIATAN AWAL / PENDAHULUAN SESI 2]",
          "1. Salam, Doa & Pengondisian: Guru membuka Sesi 2 dengan ramah dan memimpin doa berkesadaran.",
          "2. Review & Keterkaitan Sesi 1: Guru mereview singkat hasil Sesi 1 dan menghubungkan dengan tantangan Sesi 2.",
          "💡 [KEGIATAN INTI SESI 2]",
          "3. Pendalaman & Konstruksi Hasil Karya: Murid berdiskusi menyusun produk karya (poster/infografis/laporan).",
          "4. Gallery Walk & Presentasi Kelompok: Tiap kelompok mempresentasikan karya dan menerima masukan sejawat.",
          "5. Penguatan Konsep oleh Guru: Guru meluruskan miskonsepsi dan memberikan penguatan konsep mendasar.",
          "🏁 [KEGIATAN PENUTUP SESI 2]",
          "6. Refleksi & Evaluasi Sesi 2: Murid melakukan refleksi diri/kelompok dan mengerjakan kuis formatif singkat.",
          "7. Apresiasi & Doa Penutup Sesi 2: Guru memberikan apresiasi atas kerja sama murid dan memandu doa penutup.",

          (Lakukan pola lengkap Awal -> Inti -> Penutup yang sama untuk Pertemuan 3 dan Pertemuan 4 jika jumlah pertemuan 3 atau 4!)
        ],
        labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Konstruksi Pemahaman, Eksplorasi Kolaboratif, Penalaran Kritis & Aplikasi Nyata"
      }
   - penutup: {
       langkah: [3-4 aktivitas: Penyimpulan bersama, refleksi mendalam siswa & guru, umpan balik konstruktif, serta doa & apresiasi],
       labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Refleksi Mendalam, Evaluasi Diri & Konsolidasi Makna"
     }
7. asesmen: { diagnostik, formatif, sumatif } (Catatan: diagnostik, formatif, sumatif WAJIB berupa teks/string deskriptif sederhana, BUKAN object)
8. refleksiGuruDanMurid: { refleksiGuru, refleksiMurid }

Hasilkan JSON lengkap.
`;

    const rawText = await callGemini(prompt);
    if (rawText) {
      const data = JSON.parse(rawText);

      // Helper to convert objects to readable string
      const stringifyField = (val: any) => {
        if (!val) return "";
        if (typeof val === "string") return val;
        if (typeof val === "object") {
          if (val.teknik || val.instrumen) {
            const parts = [];
            if (val.teknik) parts.push(`Teknik: ${val.teknik}`);
            if (val.instrumen) parts.push(`Instrumen: ${val.instrumen}`);
            return parts.join(" | ");
          }
          return Object.entries(val)
            .map(([k, v]) => `${k}: ${v}`)
            .join(", ");
        }
        return String(val);
      };

      if (data.asesmen) {
        data.asesmen.diagnostik = stringifyField(data.asesmen.diagnostik);
        data.asesmen.formatif = stringifyField(data.asesmen.formatif);
        data.asesmen.sumatif = stringifyField(data.asesmen.sumatif);
      }
      if (data.pengalamanBelajarMendalam) {
        data.pengalamanBelajarMendalam.memahami = stringifyField(data.pengalamanBelajarMendalam.memahami);
        data.pengalamanBelajarMendalam.mengaplikasikan = stringifyField(data.pengalamanBelajarMendalam.mengaplikasikan);
        data.pengalamanBelajarMendalam.merefleksikan = stringifyField(data.pengalamanBelajarMendalam.merefleksikan);
      }

      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-rpm, using fallback:", err);
  }

  // Fallback RPM
  const ALL_DIMENSI = [
    "Keimanan dan ketakwaan",
    "Kewargaan",
    "Penalaran kritis",
    "Kreativitas",
    "Kolaborasi",
    "Kemandirian",
    "Kesehatan",
    "Komunikasi",
  ];

  return res.json({
    success: true,
    data: {
      identitas: {
        satuanPendidikan: satuanPendidikan || "SD Negeri 1 Pembina",
        mapel: mapel || "Mata Pelajaran Utama",
        kelasFase: kelasFase || "Kelas 4 / Fase B",
        alokasiWaktu: alokasiWaktu || "2 x 35 Menit",
        cp: cpText || "Peserta didik menguasai Capaian Pembelajaran terpadu.",
        tp: tpText || "Menganalisis dan mengaplikasikan konsep dalam kehidupan.",
      },
      dimensiProfilLulusan: ALL_DIMENSI.map((nama) => ({
        nama,
        catatan: `Menumbuhkan karakter ${nama.toLowerCase()} melalui aktivitas diskusi dan refleksi.`,
        aktif: true,
      })),
      identifikasiPembelajaran: {
        karakteristikMurid: karakteristikMurid || "Gaya belajar beragam (visual & kinestetik), antusias pada eksplorasi praktis.",
        karakteristikMateri: karakteristikMateri || "Konseptual & eksploratif, dekat dengan pengalaman nyata di lingkungan sekitar.",
      },
      pengalamanBelajarMendalam: {
        memahami: "Siswa mengamati tayangan media/spesimen nyata dan mendiskusikan konsep dasar bersama teman sebaya.",
        mengaplikasikan: "Siswa bekerja berpasangan/kelompok melakukan percobaan kontekstual dan menyelesaikan LPD.",
        merefleksikan: "Siswa mengungkapkan pembelajaran penting hari ini dan dampaknya terhadap kebiasaan harian.",
      },
      desainPembelajaran: {
        praktikPedagogis: "Problem-Based Learning (PBL) & Deep Learning Inquiry.",
        kemitraanBelajar: "Kolaborasi kelompok sebaya (peer learning) dan umpan balik antar kelompok.",
        lingkunganBelajar: "Ruang kelas fleksibel dan suportif yang mendorong interaksi aktif.",
        pemanfaatanTeknologiDigital: "Penggunaan media presentasi visual, video edukasi, dan asesmen interaktif.",
      },
      tahapanPembelajaran: {
        pembukaan: {
          langkah: [
            "Guru membuka pelajaran dengan salam hangat, berdoa bersama secara khidmat, dan mengecek kesiapan fisik serta mental peserta didik (Mindful Learning).",
            "Guru menyajikan tayangan/benda konkret sederhana sebagai apersepsi dan mengajukan pertanyaan pemantik kontekstual.",
            "Guru menyampaikan Tujuan Pembelajaran (TP) serta pentingnya mengembangkan Dimensi Profil Lulusan.",
          ],
          labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Pengondisian Berkesadaran (Mindful Learning), Motivasi & Apersepsi Bermakna",
        },
        inti: {
          langkah: [
            "--- PERTEMUAN 1 ---",
            "1. Orientasi Masalah (Memahami): Guru menyajikan situasi masalah/fenomena nyata. Murid mengamati secara cermat dan merumuskan pertanyaan awal.",
            "2. Pengorganisasian Kelompok Berdiferensiasi: Murid dibagi menjadi kelompok heterogen (4-5 siswa) berdasarkan kesiapan belajar dan gaya belajar.",
            "3. Penyelidikan & Eksplorasi Hands-On: Murid secara aktif melakukan eksperimen/pengamatan media konkret dan mengumpulkan data awal pada Lembar Kerja (LPD).",
            "--- PERTEMUAN 2 ---",
            "4. Diskusi & Analisis Kritis (Mengaplikasikan): Murid berdiskusi mengolah hasil pengamatan, mengaitkannya dengan teori, dan merumuskan solusi kelompok.",
            "5. Konstruksi Hasil Karya: Setiap kelompok menyusun hasil diskusi dalam bentuk produk visual/skema/bagan atau laporan ringkas.",
            "6. Unjuk Kerja & Peer Review (Komunikasi): Murid mempresentasikan hasil karya kelompok di depan kelas dan mendengarkan umpan balik dari kelompok lain.",
            "7. Penguatan Konsep oleh Guru: Guru memberikan konfirmasi, meluruskan miskonsepsi, dan memberikan penguatan atas temuan murid.",
          ],
          labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Konstruksi Pemahaman, Eksplorasi Kolaboratif, Penalaran Kritis & Aplikasi Nyata",
        },
        penutup: {
          langkah: [
            "Guru bersama murid menyimpulkan konsep utama yang telah dipelajari hari ini.",
            "Murid melakukan refleksi diri (Merefleksikan): mengungkapkan hal paling berkesan, tantangan yang dihadapi, dan ide perbaikan.",
            "Guru memberikan umpan balik apresiatif, informasi rencana pertemuan berikutnya, serta menutup dengan doa dan salam.",
          ],
          labelPrinsipMendalam: "Prinsip Pembelajaran Mendalam: Refleksi Mendalam, Evaluasi Diri & Konsolidasi Makna",
        },
      },
      asesmen: {
        diagnostik: "Pertanyaan pemantik kognitif awal dan tes kesiapan belajar.",
        formatif: "Lembar observasi aktivitas kelompok, rubrik presentasi, dan cek pemahaman.",
        sumatif: "Tes tertulis pemahaman konsep / penugasan unjuk kerja akhir.",
      },
      refleksiGuruDanMurid: {
        refleksiGuru: "Apakah tujuan pembelajaran tercapai sepenuhnya? Strategi apa yang paling efektif bagi siswa?",
        refleksiMurid: "Apa hal baru yang paling berkesan bagi saya hari ini? Bagaimana saya dapat menerapkan pengetahuan ini?",
      },
    },
    fallback: true,
  });
});

// 6. Generate Jurnal Assistant (AI Helper for Daily Log)
app.post("/api/generate-jurnal", async (req, res) => {
  const { tpText, mapel, kelas, materi } = req.body;

  try {
    const prompt = `
Bantu guru menyusun draf Ringkasan Kegiatan Pembelajaran (Pembukaan, Inti, Penutup) dan Catatan Refleksi Kejadian Harian Mengajar.

Mata Pelajaran: ${mapel}
Kelas/Fase: ${kelas}
Materi / TP: ${tpText} (${materi || ""})

Format JSON output:
{
  "ringkasanKegiatan": {
    "pembukaan": "Penjelasan pembuka singkat...",
    "inti": "Aktivitas utama pembelajaran...",
    "penutup": "Kegiatan penutup & penyimpulan..."
  },
  "refleksiHarian": "Catatan refleksi pengajaran hari ini, kendala siswa, dan tindak lanjut.",
  "saranTindakLanjut": "Rekomendasi untuk pertemuan berikutnya."
}
`;

    const rawText = await callGemini(prompt);
    if (rawText) {
      const data = JSON.parse(rawText);
      return res.json({ success: true, data });
    }
  } catch (err) {
    console.warn("Gemini API error in generate-jurnal, using fallback:", err);
  }

  return res.json({
    success: true,
    data: {
      ringkasanKegiatan: {
        pembukaan: "Guru menyapa siswa, berdoa bersama, mengecek presensi, dan memberikan pertanyaan pemantik terkait " + (tpText || "materi hari ini") + ".",
        inti: "Siswa menyimak pengantar konsep, berdiskusi dalam kelompok kecil, dan mempresentasikan hasil pemikiran di depan kelas.",
        penutup: "Penyimpulan materi, refleksi bersama siswa, dan penguatan nilai karakter.",
      },
      refleksiHarian: "Antusiasme siswa tinggi. Sebagian siswa memerlukan pendampingan lebih pada aspek analisis kontekstual.",
      saranTindakLanjut: "Memberikan latihan penguatan mandiri pada pertemuan selanjutnya.",
    },
    fallback: true,
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart RPM App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
