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
  const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-1.5-flash"];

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
      console.warn(`Gemini call failed with model ${model}:`, err.message || err);
      // Continue to try next model or fallback
    }
  }

  return null;
}

// 1. Generate TP Endpoint
app.post("/api/generate-tp", async (req, res) => {
  const { cpText, mapel, jenjang, fase, elemen } = req.body;

  try {
    const prompt = `
Anda adalah pakar Kurikulum Merdeka Indonesia dan pengembang modul Rencana Pembelajaran Mendalam (RPM).
Tugas Anda adalah menganalisis Capaian Pembelajaran (CP) berikut dan menghasilkan minimal 4 Tujuan Pembelajaran (TP) per lingkup materi yang terstruktur, konkret, dan operasional.

Informasi Input:
- Jenjang/Fase: ${jenjang || "SD"} / ${fase || "Fase A"}
- Mata Pelajaran: ${mapel || "Umum"}
- Elemen: ${elemen || "Utama"}
- Capaian Pembelajaran (CP): "${cpText}"

Ketentuan Hasil Output:
Setiap Tujuan Pembelajaran (TP) harus mencakup:
1. 'kode': kode unik TP (contoh: TP.1, TP.2, dst.)
2. 'lingkupMateri': lingkup materi/sub-materi
3. 'tpText': kalimat Tujuan Pembelajaran yang jelas mengacu pada taksonomi Bloom (Memahami, Mengaplikasikan, Menganalisis, dll)
4. 'dimensiProfil': array nama dimensi Profil Lulusan yang paling relevan dari 8 dimensi (Keimanan dan ketakwaan, Kewargaan, Penalaran kritis, Kreativitas, Kolaborasi, Kemandirian, Kesehatan, Komunikasi)
5. 'alokasiWaktu': perkiraan alokasi jam pelajaran (JP), contoh: "4 JP"

Hasilkan dalam format JSON array terstruktur.
`;

    const schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kode: { type: Type.STRING },
          lingkupMateri: { type: Type.STRING },
          tpText: { type: Type.STRING },
          dimensiProfil: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          alokasiWaktu: { type: Type.STRING },
        },
        required: ["kode", "lingkupMateri", "tpText", "dimensiProfil", "alokasiWaktu"],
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

  // Smart Fallback Generator for TP
  const defaultSubject = mapel || "Mata Pelajaran";
  const cleanCp = (cpText || "").trim();
  const data = [
    {
      kode: "TP.1",
      lingkupMateri: `Eksplorasi Konsep Dasar ${defaultSubject}`,
      tpText: `Peserta didik mampu mengidentifikasi dan menjelaskan konsep dasar ${cleanCp ? cleanCp.slice(0, 80) + "..." : defaultSubject} melalui pengamatan kontekstual.`,
      dimensiProfil: ["Penalaran kritis", "Kemandirian"],
      alokasiWaktu: "4 JP",
    },
    {
      kode: "TP.2",
      lingkupMateri: `Penerapan & Analisis ${defaultSubject}`,
      tpText: `Peserta didik mampu menganalisis keterkaitan antar unsur dan menerapkan prinsip dasar ${defaultSubject} dalam menyelesaikan masalah sederhana.`,
      dimensiProfil: ["Penalaran kritis", "Kolaborasi"],
      alokasiWaktu: "4 JP",
    },
    {
      kode: "TP.3",
      lingkupMateri: `Praktik & Eksperimentasi ${defaultSubject}`,
      tpText: `Peserta didik mampu mensimulasikan atau mempraktikkan langkah-langkah kerja ${defaultSubject} secara kolaboratif.`,
      dimensiProfil: ["Kolaborasi", "Kreativitas", "Komunikasi"],
      alokasiWaktu: "4 JP",
    },
    {
      kode: "TP.4",
      lingkupMateri: `Evaluasi & Refleksi Solusi ${defaultSubject}`,
      tpText: `Peserta didik mampu mengevaluasi hasil karya/solusi serta merefleksikan nilai-nilai keberlanjutan dan keimanan dalam kehidupan sehari-hari.`,
      dimensiProfil: ["Keimanan dan ketakwaan", "Kreativitas"],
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
    cpText,
    tpText,
    karakteristikMurid,
    karakteristikMateri,
    dimensiProfilSelected,
  } = req.body;

  try {
    const prompt = `
Anda adalah konsultan pendidikan Kurikulum Merdeka nasional yang ahli dalam merancang Rencana Pembelajaran Mendalam (RPM).
Buatkan dokumen modul RPM lengkap dan sangat detail berdasarkan input berikut:

IDENTITAS & CONTEXT:
- Satuan Pendidikan: ${satuanPendidikan || "SD Negeri Pembina"}
- Mata Pelajaran: ${mapel || "IPAS"}
- Kelas / Fase: ${kelasFase || "Kelas 4 / Fase B"}
- Alokasi Waktu: ${alokasiWaktu || "2 x 35 Menit"}
- Capaian Pembelajaran (CP): "${cpText}"
- Tujuan Pembelajaran (TP): "${tpText}"
- Dimensi Profil Lulusan dipilih: ${JSON.stringify(dimensiProfilSelected || [])}
- Karakteristik Murid: "${karakteristikMurid || "Gaya belajar beragam (visual, kinestetik)"}"
- Karakteristik Materi: "${karakteristikMateri || "Konseptual dan kontekstual"}"

Komponen RPM yang WAJIB ada di response JSON:
1. identitas: { satuanPendidikan, mapel, kelasFase, alokasiWaktu, cp, tp }
2. dimensiProfilLulusan: array dari 8 dimensi beserta catatan integrasinya
3. identifikasiPembelajaran: { karakteristikMurid, karakteristikMateri }
4. pengalamanBelajarMendalam: { memahami, mengaplikasikan, merefleksikan }
5. desainPembelajaran: { praktikPedagogis, kemitraanBelajar, lingkunganBelajar, pemanfaatanTeknologiDigital }
6. tahapanPembelajaran:
   - pembukaan: { langkah: [], labelPrinsipMendalam: "Pengondisian Berkesadaran & Motivasi" }
   - inti: { langkah: [], labelPrinsipMendalam: "Konstruksi Pemahaman & Aplikasi Nyata" }
   - penutup: { langkah: [], labelPrinsipMendalam: "Refleksi & Konsolidasi Makna" }
7. asesmen: { diagnostik, formatif, sumatif }
8. refleksiGuruDanMurid: { refleksiGuru, refleksiMurid }

Hasilkan JSON lengkap.
`;

    const rawText = await callGemini(prompt);
    if (rawText) {
      const data = JSON.parse(rawText);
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
            "Guru membuka pelajaran dengan salam, doa khidmat, dan mengecek kesiapan belajar.",
            "Apersepsi dan mengajukan pertanyaan pemantik kontekstual.",
            "Menjelaskan tujuan pembelajaran dan dimensi karakter yang dikembangkan.",
          ],
          labelPrinsipMendalam: "Pengondisian Berkesadaran (Mindful Learning) & Motivasi",
        },
        inti: {
          langkah: [
            "Eksplorasi Konsep (Memahami): Mengamati materi visual dan merumuskan hipotesis awal.",
            "Aplikasi Kolaboratif (Mengaplikasikan): Diskusi kelompok memecahkan masalah kontekstual.",
            "Komunikasi Karya: Mempresentasikan hasil kerja kelompok dan mendengarkan masukan.",
          ],
          labelPrinsipMendalam: "Konstruksi Pemahaman & Aplikasi Nyata (Deep Learning)",
        },
        penutup: {
          langkah: [
            "Guru dan siswa merangkum poin penting pembelajaran hari ini.",
            "Melakukan refleksi diri tentang perasaan dan pemahaman baru yang didapat.",
            "Memberikan apresiasi, umpan balik positif, doa penutup, dan salam.",
          ],
          labelPrinsipMendalam: "Refleksi & Konsolidasi Makna Berkelanjutan",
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
