import { CPData, Jenjang, Fase } from "../types";

export interface SubjectOption {
  name: string;
  category?: string;
}

export const SUBJECTS_BY_FASE: Record<Fase, string[]> = {
  "Fase Fondasi": [
    "Nilai Agama dan Budi Pekerti",
    "Jati Diri",
    "Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni (STEAM)",
  ],
  "Fase A": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Seni Rupa",
    "Seni Musik",
    "Seni Tari",
    "Seni Teater",
    "Bahasa Inggris",
    "Muatan Lokal / Bahasa Daerah",
  ],
  "Fase B": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika",
    "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Seni Rupa",
    "Seni Musik",
    "Seni Tari",
    "Seni Teater",
    "Bahasa Inggris",
    "Muatan Lokal / Bahasa Daerah",
  ],
  "Fase C": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika",
    "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Seni Rupa",
    "Seni Musik",
    "Seni Tari",
    "Seni Teater",
    "Bahasa Inggris",
    "Muatan Lokal / Bahasa Daerah",
  ],
  "Fase D": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika",
    "IPA (Ilmu Pengetahuan Alam)",
    "IPS (Ilmu Pengetahuan Sosial)",
    "Bahasa Inggris",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Informatika",
    "Seni Rupa",
    "Seni Musik",
    "Prakarya (Kerajinan, Rekayasa, Budidaya, Pengolahan)",
    "Muatan Lokal / Bahasa Daerah",
  ],
  "Fase E": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika",
    "Bahasa Inggris",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Sejarah",
    "Fisika",
    "Kimia",
    "Biologi",
    "Sosiologi",
    "Ekonomi",
    "Geografi",
    "Informatika",
    "Seni Rupa",
    "Seni Musik",
    "Muatan Lokal / Bahasa Daerah",
  ],
  "Fase F": [
    "Pendidikan Agama Islam dan Budi Pekerti",
    "Pendidikan Pancasila",
    "Bahasa Indonesia",
    "Matematika (Umum)",
    "Bahasa Inggris",
    "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    "Sejarah",
    "Matematika Lanjut",
    "Fisika",
    "Kimia",
    "Biologi",
    "Sosiologi",
    "Ekonomi",
    "Geografi",
    "Bahasa Inggris Tingkat Lanjut",
    "Informatika Lanjut",
    "Prakarya dan Kewirausahaan (PKWU)",
    "Muatan Lokal / Bahasa Daerah",
  ],
};

export const CP_DATABASE: CPData[] = [
  // ==========================================
  // --- PAUD (Fase Fondasi) ---
  // ==========================================
  {
    id: "paud-1",
    jenjang: "PAUD",
    fase: "Fase Fondasi",
    kelas: "TK-A / TK-B (4-6 Tahun)",
    mapel: "Nilai Agama dan Budi Pekerti",
    elemen: "Nilai Agama dan Budi Pekerti",
    cpText: "Anak mengenali dan mempraktikkan nilai-nilai ajaran agamanya dalam kehidupan sehari-hari, menghormati orang lain dengan latar belakang agama berbeda, serta menjaga kebersihan, kesehatan, dan kelestarian ciptaan Tuhan."
  },
  {
    id: "paud-2",
    jenjang: "PAUD",
    fase: "Fase Fondasi",
    kelas: "TK-A / TK-B (4-6 Tahun)",
    mapel: "Jati Diri",
    elemen: "Jati Diri",
    cpText: "Anak mengenali, mengekspresikan, dan mengelola emosi diri serta membangun hubungan sosial secara sehat. Anak mengenal dan memiliki perilaku positif terhadap diri dan lingkungan (bangga sebagai anak Indonesia) serta memiliki keterampilam motorik kasar, halus, dan taktil."
  },
  {
    id: "paud-3",
    jenjang: "PAUD",
    fase: "Fase Fondasi",
    kelas: "TK-A / TK-B (4-6 Tahun)",
    mapel: "Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni (STEAM)",
    elemen: "Literasi & STEAM",
    cpText: "Anak menunjukkan minat pada teks lisan/gambar, mengenal pola, bentuk, dan bilangan, melakukan eksplorasi sains sederhana, memanfaatkan teknologi secara aman, serta berkarya seni kreatif sesuai imajinasi."
  },

  // ==========================================
  // --- SD FASE A (Kelas 1-2) ---
  // ==========================================
  // Bahasa Indonesia
  {
    id: "sd-a-indo-menyimak",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Bahasa Indonesia",
    elemen: "Menyimak",
    cpText: "Peserta didik mampu bersikap menjadi pendengar yang penuh perhatian. Peserta didik menunjukkan minat pada tuturan yang didengar serta mampu memahami pesan lisan dan informasi dari teks aural (teks yang dibacakan dan/atau didengar), instruksi lisan, dan percakapan yang berkaitan dengan tujuan berkomunikasi."
  },
  {
    id: "sd-a-indo-membaca",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Bahasa Indonesia",
    elemen: "Membaca dan Memirsa",
    cpText: "Peserta didik mampu bersikap menjadi pembaca dan pemirsa yang menunjukkan minat terhadap teks yang dibaca atau dipirsa. Peserta didik mampu membaca kata-kata yang dikenalinya sehari-hari dengan fasih dan memahami informasi dari bacaan serta tayangan yang dipirsa mengenai diri dan lingkungan narasi/informasi sederhana."
  },
  {
    id: "sd-a-indo-berbicara",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Bahasa Indonesia",
    elemen: "Berbicara dan Mempresentasikan",
    cpText: "Peserta didik mampu berbicara dengan santun tentang beragam topik yang dikenali menggunakan volume dan intonasi yang tepat sesuai konteks. Peserta didik mampu merespons dengan bertanya tentang sesuatu, menjawab, dan menanggapi komentar orang lain secara santun dan jelas."
  },
  {
    id: "sd-a-indo-menulis",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Bahasa Indonesia",
    elemen: "Menulis",
    cpText: "Peserta didik mampu menunjukkan keterampilan menulis permulaan dengan sikap menulis yang benar. Peserta didik mampu menuliskan kata dan kalimat sederhana dengan huruf tegak bersambung atau lepas secara rapi serta mampu menyusun teks deskripsi pendek sederhana."
  },

  // Pendidikan Pancasila
  {
    id: "sd-a-pancasila-pancasila",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Pancasila",
    elemen: "Pancasila",
    cpText: "Peserta didik mampu mengenali simbol-simbol Pancasila dan Lambang Negara Garuda Pancasila, menceritakan hubungan antara simbol dan sila-sila Pancasila, serta mengidentifikasi tugas dan perannya di rumah maupun sekolah."
  },
  {
    id: "sd-a-pancasila-uud",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Pancasila",
    elemen: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    cpText: "Peserta didik mampu mengidentifikasi aturan yang ada di rumah dan di sekolah, menceritakan contoh sikap mematuhi dan tidak mematuhi aturan di rumah dan di sekolah, serta menunjukkan perilaku mematuhi aturan."
  },
  {
    id: "sd-a-pancasila-bhinneka",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Pancasila",
    elemen: "Bhinneka Tunggal Ika",
    cpText: "Peserta didik mampu menyebutkan identitas dirinya sesuai dengan jenis kelamin, minat, dan perilakunya, menyebutkan identitas diri teman-temannya di lingkungan rumah dan sekolah, serta menghargai perbedaan."
  },
  {
    id: "sd-a-pancasila-nkri",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Pancasila",
    elemen: "Negara Kesatuan Republik Indonesia",
    cpText: "Peserta didik mampu mengidentifikasi dan menceritakan bentuk kerja sama dalam keberagaman di rumah dan sekolah, serta menerapkan nilai gotong royong dan kebersamaan."
  },

  // Matematika
  {
    id: "sd-a-mtk-bilangan",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Matematika",
    elemen: "Bilangan",
    cpText: "Peserta didik menunjukkan pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 100. Peserta didik dapat membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, melakukan penjumlahan dan pengurangan menggunakan benda konkret."
  },
  {
    id: "sd-a-mtk-aljabar",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Matematika",
    elemen: "Aljabar",
    cpText: "Peserta didik dapat menunjukan pemahaman makna simbol sama dengan (=) dalam posisi kalimat matematika sederhana dan menunjukkan pola gambar atau pola bilangan yang membesar/mengecil."
  },
  {
    id: "sd-a-mtk-pengukuran",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Matematika",
    elemen: "Pengukuran",
    cpText: "Peserta didik dapat membandingkan panjang dan berat benda secara langsung, membandingkan durasi waktu, serta mengukur panjang menggunakan satuan tidak baku."
  },
  {
    id: "sd-a-mtk-geometri",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Matematika",
    elemen: "Geometri",
    cpText: "Peserta didik dapat mengenal berbagai bangun datar (segitiga, segi empat, segi banyak, lingkaran) dan bangun ruang (balok, kubus, tabung, kerucut, bola) berdasarkan ciri-cirinya."
  },
  {
    id: "sd-a-mtk-data",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Matematika",
    elemen: "Analisis Data dan Peluang",
    cpText: "Peserta didik dapat mengurutkan, membandingkan, menyajikan, dan menganalisis data sederhana menggunakan turus atau piktogram."
  },

  // PAI
  {
    id: "sd-a-pai-quran",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Al-Qur'an Hadis",
    cpText: "Peserta didik mampu mengenali huruf hijaiyah dan harakatnya, membaca surah-surah pendek Al-Qur'an (Al-Fatihah, Ikhlas, Falaq, An-Nas) secara tartil, dan membiasakan perilaku gemar membaca Al-Qur'an."
  },
  {
    id: "sd-a-pai-akidah",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Akidah",
    cpText: "Peserta didik mampu mengenal Rukun Iman (iman kepada Allah SWT dan malaikat-Nya), mengenal Asmaul Husna (Ar-Rahman, Ar-Rahim, Al-Malik, Al-Quddus) dan menerapkannya dalam rasa syukur."
  },
  {
    id: "sd-a-pai-fikih",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Fikih",
    cpText: "Peserta didik mampu memahami tata cara bersuci (wudu dan tayamum), melafalkan bacaan shalat, serta mempraktikkan ibadah shalat fardhu secara tertib."
  },

  // PJOK
  {
    id: "sd-a-pjok-gerak",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    elemen: "Terampil Bergerak",
    cpText: "Peserta didik mampu mempraktikkan pola gerak dasar lokomotor (jalan, lari, lompat), non-lokomotor (memutar, mengayun), dan manipulatif (melempar, menangkap, menendang) sesuai irama."
  },
  {
    id: "sd-a-pjok-sehat",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan)",
    elemen: "Memilih Hidup yang Sehat",
    cpText: "Peserta didik mampu menerapkan perilaku hidup bersih dan sehat (mencuci tangan, memilih makanan bergizi, menjaga kebersihan tubuh dan pakaian) dalam kehidupan harian."
  },

  // Seni Rupa
  {
    id: "sd-a-seni-rupa-mengalami",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Seni Rupa",
    elemen: "Mengalami & Menciptakan",
    cpText: "Peserta didik mampu mengeksplorasi unsur rupa (garis, bentuk, warna, tekstur) dari alam sekitar dan membuat karya seni 2D/3D visual menggunakan media menggambar, memotong, dan menempel."
  },

  // Bahasa Inggris
  {
    id: "sd-a-bing-menyimak",
    jenjang: "SD",
    fase: "Fase A",
    kelas: "Kelas 1 & 2",
    mapel: "Bahasa Inggris",
    elemen: "Menyimak - Berbicara (Listening - Speaking)",
    cpText: "Peserta didik menggunakan bahasa Inggris sederhana untuk berinteraksi dalam situasi sosial di kelas, merespons instruksi lisan sederhana, menyapa, berpamitan, dan menyebutkan benda/hewan."
  },

  // ==========================================
  // --- SD FASE B (Kelas 3-4) ---
  // ==========================================
  // Bahasa Indonesia
  {
    id: "sd-b-indo-menyimak",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Indonesia",
    elemen: "Menyimak",
    cpText: "Peserta didik mampu memahami ide pokok dan ide pendukung dari teks lisan, instruksi lisan kompleks, teks narasi yang dibacakan, serta percakapan sehari-hari secara kritis."
  },
  {
    id: "sd-b-indo-membaca",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Indonesia",
    elemen: "Membaca dan Memirsa",
    cpText: "Peserta didik mampu membaca kata-kata baru dengan pola kombinasi huruf yang telah dikenalinya dengan fasih, memahami pesan dan informasi kontekstual dari teks narasi dan deskripsi visual."
  },
  {
    id: "sd-b-indo-berbicara",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Indonesia",
    elemen: "Berbicara dan Mempresentasikan",
    cpText: "Peserta didik mampu menyampaikan ide, gagasan, dan tanggapan dengan pilihan kata yang tepat dan santun dalam diskusi kelompok serta mempresentasikan informasi dari hasil pengamatan."
  },
  {
    id: "sd-b-indo-menulis",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Indonesia",
    elemen: "Menulis",
    cpText: "Peserta didik mampu menulis teks narasi, deskripsi, dan prosedur sederhana dengan rangkaian kalimat yang beragam dan struktur paragraf yang terpadu sesuai ejaan bahasa Indonesia yang benar."
  },

  // Pendidikan Pancasila
  {
    id: "sd-b-pancasila-pancasila",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Pancasila",
    elemen: "Pancasila",
    cpText: "Peserta didik mampu memahami arti makna sila-sila Pancasila dan hubungannya dengan kehidupan sehari-hari, serta menerapkan nilai-nilai Pancasila dalam lingkungan keluarga, sekolah, dan masyarakat."
  },
  {
    id: "sd-b-pancasila-uud",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Pancasila",
    elemen: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    cpText: "Peserta didik mampu mengidentifikasi hak dan kewajiban sebagai anggota keluarga dan warga sekolah, serta melaksanakan kewajiban dan haknya secara seimbang."
  },
  {
    id: "sd-b-pancasila-bhinneka",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Pancasila",
    elemen: "Bhinneka Tunggal Ika",
    cpText: "Peserta didik mampu menjelaskan keberagaman suku bangsa, agama, budaya, dan bahasa daerah di Indonesia serta menunjukkan sikap toleransi dan saling menghargai."
  },
  {
    id: "sd-b-pancasila-nkri",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Pancasila",
    elemen: "Negara Kesatuan Republik Indonesia",
    cpText: "Peserta didik mampu mengidentifikasi susunan wilayah RT, RW, desa/kelurahan, dan kecamatan serta menunjukkan sikap bangga dan menjaga keutuhan lingkungan wilayah sekitar."
  },

  // Matematika
  {
    id: "sd-b-mtk-bilangan",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Matematika",
    elemen: "Bilangan",
    cpText: "Peserta didik menunjukkan pemahaman bilangan cacah sampai 10.000, pecahan senilai dan pecahan sederhana, melakukan perkalian dan pembagian bilangan cacah, serta menyelesaikan masalah kontekstual."
  },
  {
    id: "sd-b-mtk-aljabar",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Matematika",
    elemen: "Aljabar",
    cpText: "Peserta didik dapat mengisi nilai yang belum diketahui dalam kalimat matematika yang melibatkan penjumlahan/pengurangan dan mengidentifikasi pola gambar/pola bilangan berulang."
  },
  {
    id: "sd-b-mtk-pengukuran",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Matematika",
    elemen: "Pengukuran",
    cpText: "Peserta didik dapat mengukur panjang dan berat benda menggunakan satuan baku, mengestimasi luas dan volume menggunakan satuan tidak baku dan satuan baku."
  },
  {
    id: "sd-b-mtk-geometri",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Matematika",
    elemen: "Geometri",
    cpText: "Peserta didik dapat mendeskripsikan ciri-ciri berbagai bentuk bangun datar (segiempat, segitiga, segibanyak) dan mendeteksi posisi benda atau posisi relatif pada peta sederhana."
  },
  {
    id: "sd-b-mtk-data",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Matematika",
    elemen: "Analisis Data dan Peluang",
    cpText: "Peserta didik dapat mengumpulkan, mengurutkan, menyajikan, dan menganalisis data dalam bentuk tabel, diagram gambar (piktogram), dan diagram batang."
  },

  // IPAS
  {
    id: "sd-b-ipas-pemahaman",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    elemen: "Pemahaman IPAS (Sains dan Sosial)",
    cpText: "Peserta didik menganalisis hubungan antara bentuk serta fungsi bagian tubuh tumbuhan/hewan, siklus hidup makhluk hidup, wujud zat dan perubahannya, gaya dan gerak, bentuk-bentuk energi, bentang alam, serta ragam kearifan lokal daerahnya."
  },
  {
    id: "sd-b-ipas-proses",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    elemen: "Keterampilan Proses",
    cpText: "Peserta didik mampu mengamati, mempertanyakan dan memprediksi, merencanakan dan melakukan penyelidikan sederhana, memproses serta menganalisis data/informasi, merefleksikan dan mengevaluasi, serta mengomunikasikan hasil pengamatan IPAS."
  },

  // PAI
  {
    id: "sd-b-pai-quran",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Al-Qur'an Hadis",
    cpText: "Peserta didik mampu membaca Surah Al-Hujurat/13 dan surah-surah pendek dengan hukum tajwid sederhana, menjelaskan isi kandungan ayat, dan menghafalkannya secara lancar."
  },
  {
    id: "sd-b-pai-akidah",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Akidah",
    cpText: "Peserta didik memahami sifat-sifat Allah SWT, Asmaul Husna (Al-Basir, Al-Adl, Al-Azim), iman kepada kitab-kitab Allah dan rasul-rasul Allah."
  },
  {
    id: "sd-b-pai-fikih",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Pendidikan Agama Islam dan Budi Pekerti",
    elemen: "Fikih",
    cpText: "Peserta didik memahami tata cara shalat fardhu, shalat berjamah, puasa Ramadan, serta tanda-tanda usia baligh menurut fikih Islam."
  },

  // Bahasa Inggris
  {
    id: "sd-b-bing-menyimak",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Inggris",
    elemen: "Menyimak - Berbicara",
    cpText: "Peserta didik menggunakan bahasa Inggris untuk berinteraksi dalam lingkup situasi sosial yang familiar, mengungkapkan perasaan, kebutuhan, dan aktivitas sehari-hari."
  },
  {
    id: "sd-b-bing-membaca",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Inggris",
    elemen: "Membaca - Memirsa",
    cpText: "Peserta didik memahami kata-kata dan kalimat sederhana yang dipirsa pada gambar atau bacaan bergambar sederhana mengenai rutinitas harian."
  },
  {
    id: "sd-b-bing-menulis",
    jenjang: "SD",
    fase: "Fase B",
    kelas: "Kelas 3 & 4",
    mapel: "Bahasa Inggris",
    elemen: "Menulis - Mempresentasikan",
    cpText: "Peserta didik menyusun teks deskripsi pendek sederhana dalam bahasa Inggris menggunakan bantuan gambar dan panduan kosa kata."
  },

  // ==========================================
  // --- SD FASE C (Kelas 5-6) ---
  // ==========================================
  // Bahasa Indonesia
  {
    id: "sd-c-indo-menyimak",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Bahasa Indonesia",
    elemen: "Menyimak",
    cpText: "Peserta didik mampu menganalisis gagasan dan pesan dari berbagai jenis teks lisan (sastra dan non-sastra), eksplanasi, presentasi, dan diskusi interaktif secara kritis."
  },
  {
    id: "sd-c-indo-membaca",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Bahasa Indonesia",
    elemen: "Membaca dan Memirsa",
    cpText: "Peserta didik mampu mengevaluasi informasi, ide pokok, serta makna tersirat dan tersurat dari teks sastra (puisi, cerpen) dan teks informatif (narasi, eksposisi, prosedur)."
  },
  {
    id: "sd-c-indo-berbicara",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Bahasa Indonesia",
    elemen: "Berbicara dan Mempresentasikan",
    cpText: "Peserta didik mampu menyampaikan gagasan, hasil pengamatan, dan pendapat dalam diskusi formal dengan argumen yang logis, santun, serta menggunakan kosa kata baku."
  },
  {
    id: "sd-c-indo-menulis",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Bahasa Indonesia",
    elemen: "Menulis",
    cpText: "Peserta didik mampu menulis karangan eksposisi, narasi, dan eksplanasi secara terstruktur dengan ejaan, tanda baca, dan paragraf yang kohesif serta kreatif."
  },

  // Pendidikan Pancasila
  {
    id: "sd-c-pancasila-pancasila",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Pendidikan Pancasila",
    elemen: "Pancasila",
    cpText: "Peserta didik mampu menganalisis keterkaitan sila-sila Pancasila sebagai satu kesatuan utuh dan menerapkan nilai-nilai Pancasila dalam kehidupan berbangsa dan bernegara."
  },
  {
    id: "sd-c-pancasila-uud",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Pendidikan Pancasila",
    elemen: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    cpText: "Peserta didik mampu menganalisis bentuk-bentuk norma, aturan, hak dan kewajiban dalam kehidupan bermasyarakat dan bernegara serta menyusun komitmen bersama."
  },
  {
    id: "sd-c-pancasila-bhinneka",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Pendidikan Pancasila",
    elemen: "Bhinneka Tunggal Ika",
    cpText: "Peserta didik mampu menyajikan ragam kebudayaan daerah Indonesia dan mempromosikan sikap saling menghormati keragaman budaya nasional sebagai kekayaan bangsa."
  },
  {
    id: "sd-c-pancasila-nkri",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Pendidikan Pancasila",
    elemen: "Negara Kesatuan Republik Indonesia",
    cpText: "Peserta didik mampu menganalisis wilayah NKRI sebagai satu kesatuan geografis dan sosial budaya, serta berpartisipasi menjaga keutuhan bangsa."
  },

  // Matematika
  {
    id: "sd-c-mtk-bilangan",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Matematika",
    elemen: "Bilangan",
    cpText: "Peserta didik memahami bilangan cacah sampai 1.000.000, operasi hitung pecahan campuran/desimal, persen, rasio, dan skala dalam kehidupan sehari-hari."
  },
  {
    id: "sd-c-mtk-aljabar",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Matematika",
    elemen: "Aljabar",
    cpText: "Peserta didik dapat menyatakan kalimat matematika menggunakan huruf atau simbol untuk mewakili nilai yang belum diketahui, serta menemukan pola dan aturan dalam barisan bilangan."
  },
  {
    id: "sd-c-mtk-pengukuran",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Matematika",
    elemen: "Pengukuran",
    cpText: "Peserta didik dapat mengukur keliling dan luas berbagai bentuk bangun datar gabungan, mengukur volume bangun ruang (kubus dan balok), serta menggunakan satuan luas dan volume baku."
  },
  {
    id: "sd-c-mtk-geometri",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Matematika",
    elemen: "Geometri",
    cpText: "Peserta didik mampu mengkonstruksi dan mengurai bangun ruang (kubus, balok, prisma, limas, tabung), mengenali sifat-sifatnya, dan membayangkan bentuk 3D dari jaring-jaringnya."
  },
  {
    id: "sd-c-mtk-data",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "Matematika",
    elemen: "Analisis Data dan Peluang",
    cpText: "Peserta didik mampu mengumpulkan, mengorganisasikan, menyajikan data dalam bentuk diagram garis, diagram lingkaran, serta menghitung rata-rata (mean) dan modus data."
  },

  // IPAS
  {
    id: "sd-c-ipas-pemahaman",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    elemen: "Pemahaman IPAS (Sains dan Sosial)",
    cpText: "Peserta didik menganalisis organ tubuh manusia (sistem pencernaan, pernapasan, peredaran darah), jaring-jaring makanan, gelombang cahaya/bunyi, tata surya, kondisi geografis Indonesia, serta perjuangan kemerdekaan bangsa."
  },
  {
    id: "sd-c-ipas-proses",
    jenjang: "SD",
    fase: "Fase C",
    kelas: "Kelas 5 & 6",
    mapel: "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    elemen: "Keterampilan Proses",
    cpText: "Peserta didik merencanakan dan melakukan penyelidikan ilmiah mandiri, mengumpulkan data kualitatif dan kuantitatif, menyimpulkan hubungan sebab-akibat, dan menyajikan laporan proyek IPAS."
  },

  // ==========================================
  // --- SMP FASE D (Kelas 7-9) ---
  // ==========================================
  // Bahasa Indonesia
  {
    id: "smp-d-indo-menyimak",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Bahasa Indonesia",
    elemen: "Menyimak",
    cpText: "Peserta didik mampu menganalisis gagasan, pandangan, pesan, dan akurasi informasi dari teks lisan deskripsi, narasi, prosedur, laporan hasil observasi, diskusi, dan eksplanasi."
  },
  {
    id: "smp-d-indo-membaca",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Bahasa Indonesia",
    elemen: "Membaca dan Memirsa",
    cpText: "Peserta didik mampu mengevaluasi struktur dan kaidah kebahasaan berbagai jenis teks (berita, iklan, cerpen, esai, puisi), menemukan bias informasi, dan menilai estetika teks sastra."
  },
  {
    id: "smp-d-indo-berbicara",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Bahasa Indonesia",
    elemen: "Berbicara dan Mempresentasikan",
    cpText: "Peserta didik mampu menyampaikan gagasannya dalam bentuk pidato, diskusi, debat, dan presentasi dengan artikulasi yang jelas, tata bahasa yang tepat, serta sikap percaya diri."
  },
  {
    id: "smp-d-indo-menulis",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Bahasa Indonesia",
    elemen: "Menulis",
    cpText: "Peserta didik mampu menulis berbagai jenis teks (deskripsi, cerpen, prosedur, laporan, tanggapan, persuasif) dengan struktur logis, kaidah EBI yang benar, dan gagasan orisinal."
  },

  // Matematika
  {
    id: "smp-d-mtk-bilangan",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Matematika",
    elemen: "Bilangan",
    cpText: "Peserta didik dapat melakukan operasi aritmetika pada bilangan rasional dan irasional, pangkat bulat dan bentuk akar, serta menyelesaikan masalah aritmetika sosial (untung, rugi, bunga, diskon)."
  },
  {
    id: "smp-d-mtk-aljabar",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Matematika",
    elemen: "Aljabar",
    cpText: "Peserta didik dapat memfaktorkan bentuk aljabar, menyelesaikan persamaan dan pertidaksamaan linier satu/dua variabel (SPLDV), serta menyajikan fungsi linier dan kuadrat dalam grafik."
  },
  {
    id: "smp-d-mtk-geometri",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Matematika",
    elemen: "Geometri",
    cpText: "Peserta didik dapat membuktikan teorema Pythagoras, mengidentifikasi sifat-sifat lingkaran, hubungan sudut, serta melakukan transformasi geometri (translasi, refleksi, rotasi, dilatasi)."
  },
  {
    id: "smp-d-mtk-data",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Matematika",
    elemen: "Analisis Data dan Peluang",
    cpText: "Peserta didik dapat menganalisis ukuran pemusatan (mean, median, modus) dan penyebaran data, membuat box plot, serta mengestimasi peluang teoritis dan empiris kejadian majemuk."
  },

  // IPA
  {
    id: "smp-d-ipa-pemahaman",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "IPA (Ilmu Pengetahuan Alam)",
    elemen: "Pemahaman IPA",
    cpText: "Peserta didik memahami konsep sel dan organisasi kehidupan, suhu dan kalor, gerak dan gaya, wujud zat, sistem organ tubuh manusia, gelombang dan optik, listrik dan magnet, serta isu iklim bumi."
  },
  {
    id: "smp-d-ipa-proses",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "IPA (Ilmu Pengetahuan Alam)",
    elemen: "Keterampilan Proses",
    cpText: "Peserta didik menerapkan metode ilmiah, merumuskan hipotesis, mengukur besaran fisis, menganalisis data variabel eksperimen, dan mengomunikasikan laporan ilmiah."
  },

  // IPS
  {
    id: "smp-d-ips-pemahaman",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "IPS (Ilmu Pengetahuan Sosial)",
    elemen: "Pemahaman Konsep IPS",
    cpText: "Peserta didik memahami interaksi antarwilayah di Indonesia, dinamika penduduk, sejarah kemerdekaan nasional, kegiatan ekonomi (produksi, distribusi, konsumsi), pasar, dan perubahan sosial era digital."
  },

  // Informatika
  {
    id: "smp-d-infor-bk",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Informatika",
    elemen: "Berpikir Komputasional (BK)",
    cpText: "Peserta didik menerapkan strategi berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, dan algoritma) untuk memecahkan persoalan yang melibatkan data terstruktur."
  },
  {
    id: "smp-d-infor-ap",
    jenjang: "SMP",
    fase: "Fase D",
    kelas: "Kelas 7, 8 & 9",
    mapel: "Informatika",
    elemen: "Algoritma dan Pemrograman (AP)",
    cpText: "Peserta didik mampu memahami dan mengembangkan program visual (Scratch) atau teks (Python sederhana) yang mencakup ekspresi, percabangan, perulangan, dan fungsi."
  },

  // ==========================================
  // --- SMA / SMK FASE E (Kelas 10) ---
  // ==========================================
  // Fisika
  {
    id: "sma-e-fisika-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Fisika",
    elemen: "Pemahaman Fisika",
    cpText: "Peserta didik mampu menerapkan konsep besaran fisis dan pengukurannya, vektor, kinematika gerak lurus, hukum-hukum Newton, kerja dan energi, serta sumber energi terbarukan ramah lingkungan."
  },
  {
    id: "sma-e-fisika-proses",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Fisika",
    elemen: "Keterampilan Proses",
    cpText: "Peserta didik merancang eksperimen fisika sederhana, mengukur dengan alat ukur presisi (jangka sorong, mikrometer), menganalisis ralat/ketidakpastian, dan menyajikan laporan ilmiah."
  },

  // Kimia
  {
    id: "sma-e-kimia-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Kimia",
    elemen: "Pemahaman Kimia",
    cpText: "Peserta didik memahami 12 prinsip Kimia Hijau (Green Chemistry), perkembangan teori atom, konfigurasi elektron, sistem periodik unsur, ikatan kimia, dan hukum-hukum dasar kimia (stoikiometri)."
  },

  // Biologi
  {
    id: "sma-e-biologi-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Biologi",
    elemen: "Pemahaman Biologi",
    cpText: "Peserta didik menganalisis keanekaragaman hayati Indonesia (gen, jenis, ekosistem), peranan dan replikasi virus, interaksi komponen ekosistem, serta perubahan lingkungan dan konservasi."
  },

  // Sosiologi
  {
    id: "sma-e-sosiologi-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Sosiologi",
    elemen: "Pemahaman Sosiologi",
    cpText: "Peserta didik memahami fungsi sosiologi dalam mengkaji gejala sosial, pembentukan identitas diri, interaksi sosial, tindakan sosial, lembaga sosial, serta merancang penelitian sosial kualitatif/kuantitatif."
  },

  // Ekonomi
  {
    id: "sma-e-ekonomi-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Ekonomi",
    elemen: "Pemahaman Ekonomi",
    cpText: "Peserta didik menganalisis kelangkaan sumber daya dan biaya peluang, mekanisme pasar permintaan-penawaran, perbankan dan OJK, sistem pembayaran digital, serta literasi keuangan."
  },

  // Geografi
  {
    id: "sma-e-geografi-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Geografi",
    elemen: "Pemahaman Geografi",
    cpText: "Peserta didik menerapkan konsep dasar geografi, prinsip dan pendekatan geografi, peta dasar, Penginderaan Jauh, Sistem Informasi Geografis (SIG), serta analisis geosfer (litosfer, atmosfer, hidrosfer)."
  },

  // Sejarah
  {
    id: "sma-e-sejarah-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase E",
    kelas: "Kelas 10",
    mapel: "Sejarah",
    elemen: "Pemahaman Sejarah",
    cpText: "Peserta didik menganalisis konsep dasar ilmu sejarah, cara berpikir diakronis dan sinkronis, metode penelitian sejarah, serta asal-usul nenek moyang dan jalur rempah kerajaan Hindu-Buddha dan Islam di Nusantara."
  },

  // ==========================================
  // --- SMA / SMK FASE F (Kelas 11-12) ---
  // ==========================================
  {
    id: "sma-f-mtk-lanjut-aljabar",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Matematika Lanjut",
    elemen: "Aljabar dan Fungsi Lanjut",
    cpText: "Peserta didik memahami polinomial dan operasinya, pembagian polinomial, fungsi trigonometri, fungsi eksponensial dan logaritma lanjut, serta matriks dan operasinya dalam sistem persamaan."
  },
  {
    id: "sma-f-mtk-lanjut-kalkulus",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Matematika Lanjut",
    elemen: "Kalkulus",
    cpText: "Peserta didik mampu memahami konsep limit fungsi aljabar/trigonometri, turunan fungsi, aplikasi turunan (titik stasioner, pengoptimuman), serta integral tentu dan tak tentu."
  },
  {
    id: "sma-f-fisika-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Fisika",
    elemen: "Pemahaman Fisika Lanjut",
    cpText: "Peserta didik menganalisis dinamika rotasi, kesetimbangan benda tegar, mekanika fluida, termodinamika, gelombang mekanik/elektromagnetik, optik fisis, listrik bolak-balik (AC), fisika kuantum, dan relativitas."
  },
  {
    id: "sma-f-kimia-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Kimia",
    elemen: "Pemahaman Kimia Lanjut",
    cpText: "Peserta didik menganalisis termokimia, laju reaksi dan faktor pengaruhnya, kesetimbangan kimia, larutan asam-basa, elektrokimia, kimia organik (hidrokarbon, gugus fungsi), dan makromolekul."
  },
  {
    id: "sma-f-biologi-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Biologi",
    elemen: "Pemahaman Biologi Lanjut",
    cpText: "Peserta didik menganalisis bioproses selular (transpor membran, pembelahan sel), fisiologi organ tubuh manusia, metabolisme (anabolisme & katabolisme), genetika dan hukum Mendel, bioteknologi modern, serta evolusi."
  },
  {
    id: "sma-f-pkwu-pemahaman",
    jenjang: "SMA_SMK",
    fase: "Fase F",
    kelas: "Kelas 11 & 12",
    mapel: "Prakarya dan Kewirausahaan (PKWU)",
    elemen: "Perencanaan Usaha & Pemasaran",
    cpText: "Peserta didik menyusun rencana bisnis (business plan) bidang kriya/pengolahan/rekayasa, perhitungan Break Even Point (BEP), prototype produk, pemasaran digital, dan analisis laporan keuangan usaha."
  }
];

export const CLASSES_BY_FASE: Record<Fase, string[]> = {
  "Fase Fondasi": ["TK-A (Usia 4-5)", "TK-B (Usia 5-6)", "TK-A / TK-B (Semua)"],
  "Fase A": ["Kelas 1 SD", "Kelas 2 SD", "Kelas 1 & 2 (Semua Fase A)"],
  "Fase B": ["Kelas 3 SD", "Kelas 4 SD", "Kelas 3 & 4 (Semua Fase B)"],
  "Fase C": ["Kelas 5 SD", "Kelas 6 SD", "Kelas 5 & 6 (Semua Fase C)"],
  "Fase D": ["Kelas 7 SMP", "Kelas 8 SMP", "Kelas 9 SMP", "Kelas 7, 8 & 9 (Semua Fase D)"],
  "Fase E": ["Kelas 10 SMA/SMK"],
  "Fase F": ["Kelas 11 SMA/SMK", "Kelas 12 SMA/SMK", "Kelas 11 & 12 (Semua Fase F)"],
};

/**
 * Returns all individual CP element entries for a subject in a given Fase.
 */
export function getCPElementsForSubject(
  jenjang: Jenjang,
  fase: Fase,
  mapel: string
): CPData[] {
  const normMapel = mapel.toLowerCase().trim();
  return CP_DATABASE.filter(
    (c) =>
      c.fase === fase &&
      (c.mapel.toLowerCase() === normMapel ||
        c.mapel.toLowerCase().includes(normMapel) ||
        normMapel.includes(c.mapel.toLowerCase()))
  );
}

/**
 * Returns a comprehensive CPData that aggregates ALL elements and CP text
 * for a subject across the chosen Fase, or a specific single element if chosen.
 */
export function getCPForSubject(
  jenjang: Jenjang,
  fase: Fase,
  mapel: string,
  elemenFilter?: string
): CPData {
  const matches = getCPElementsForSubject(jenjang, fase, mapel);

  // If specific element filter requested
  if (elemenFilter && elemenFilter !== "ALL") {
    const specificMatch = matches.find((m) => m.elemen === elemenFilter || m.id === elemenFilter);
    if (specificMatch) {
      return specificMatch;
    }
  }

  if (matches.length > 0) {
    const combinedElemen = Array.from(new Set(matches.map((m) => m.elemen))).join(", ");
    const combinedCpText = matches
      .map((m) => `📌 [Elemen: ${m.elemen}]\n${m.cpText}`)
      .join("\n\n");

    return {
      id: matches[0].id,
      jenjang,
      fase,
      kelas: matches[0].kelas || "Semua Kelas",
      mapel: matches[0].mapel || mapel,
      elemen: combinedElemen ? `Akumulasi Seluruh Elemen (${matches.length} Elemen)` : "Semua Elemen Capaian Pembelajaran",
      cpText: combinedCpText,
    };
  }

  // Default fallback for any custom subject across 1 academic year
  return {
    id: `custom-${Date.now()}`,
    jenjang,
    fase,
    kelas:
      fase === "Fase Fondasi"
        ? "TK-A / TK-B"
        : fase === "Fase A"
        ? "Kelas 1 & 2"
        : fase === "Fase B"
        ? "Kelas 3 & 4"
        : fase === "Fase C"
        ? "Kelas 5 & 6"
        : fase === "Fase D"
        ? "Kelas 7, 8, 9"
        : fase === "Fase E"
        ? "Kelas 10"
        : "Kelas 11 & 12",
    mapel,
    elemen: "Semua Elemen (Pemahaman Konsep & Keterampilan Proses)",
    cpText: `Peserta didik mampu memahami, menganalisis, serta menerapkan konsep-konsep kunci dan keterampilan esensial seluruh elemen pada mata pelajaran ${mapel} selama 1 Tahun Pelajaran (Semester 1 dan Semester 2) secara kritis, kreatif, dan mandiri sesuai keputusan BSKAP terbaru.`
  };
}
