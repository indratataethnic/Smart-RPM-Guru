export type Jenjang = "PAUD" | "SD" | "SMP" | "SMA_SMK";

export type Fase = "Fase Fondasi" | "Fase A" | "Fase B" | "Fase C" | "Fase D" | "Fase E" | "Fase F";

export interface CPData {
  id: string;
  jenjang: Jenjang;
  fase: Fase;
  kelas: string;
  mapel: string;
  elemen: string;
  cpText: string;
  sumber?: string;
}

export type DimensiProfil =
  | "Keimanan dan ketakwaan"
  | "Kewargaan"
  | "Penalaran kritis"
  | "Kreativitas"
  | "Kolaborasi"
  | "Kemandirian"
  | "Kesehatan"
  | "Komunikasi";

export interface TPItem {
  id: string;
  kode: string;
  bab?: string;
  lingkupMateri: string;
  tpText: string;
  dimensiProfil: DimensiProfil[];
  alokasiWaktu: string;
  semester?: 1 | 2;
  kelasTarget?: string;
  selected?: boolean;
}

export interface ATPItem {
  id: string;
  urutan: number;
  elemen: string;
  cpText: string;
  tpKode: string;
  tpText: string;
  materiTopik: string;
  atpDeskripsi: string;
  alokasiWaktu: string;
  semester: 1 | 2;
}

export interface SchoolIdentity {
  satuanPendidikan: string;
  tahunPelajaran: string;
  semester: "1 (Ganjil)" | "2 (Genap)";
  kotaPenetapan: string;
  tanggalPenetapan: string;
  namaGuru: string;
  nipGuru: string;
  namaKepalaSekolah: string;
  nipKepalaSekolah: string;
  alokasiHariEfektifS1: number;
  alokasiHariEfektifS2: number;
}

export interface ProtaPromesItem {
  bulan: string;
  mingguKe: number;
  materi: string;
  tpKode: string;
  jp: number;
  keterangan: string;
}

export interface ProtaPromesData {
  protaSummary: string;
  semester1: ProtaPromesItem[];
  semester2: ProtaPromesItem[];
}

export interface KKTPRubrikItem {
  aspek: string;
  perluBimbingan: string;
  cukup: string;
  baik: string;
  sangatBaik: string;
}

export interface KKTPIntervalItem {
  rentang: string;
  kategori: string;
}

export interface KKTPData {
  tpText: string;
  materi: string;
  deskripsiSikapKinerja: string;
  rubrik: KKTPRubrikItem[];
  intervalNilai: KKTPIntervalItem[];
}

export interface RPMTahapan {
  langkah: string[];
  labelPrinsipMendalam: string;
}

export interface RPMData {
  identitas: {
    satuanPendidikan: string;
    mapel: string;
    kelasFase: string;
    alokasiWaktu: string;
    cp: string;
    tp: string;
  };
  dimensiProfilLulusan: {
    nama: DimensiProfil;
    catatan: string;
    aktif: boolean;
  }[];
  identifikasiPembelajaran: {
    karakteristikMurid: string;
    karakteristikMateri: string;
  };
  pengalamanBelajarMendalam: {
    memahami: string;
    mengaplikasikan: string;
    merefleksikan: string;
  };
  desainPembelajaran: {
    praktikPedagogis: string;
    kemitraanBelajar: string;
    lingkunganBelajar: string;
    pemanfaatanTeknologiDigital: string;
  };
  tahapanPembelajaran: {
    pembukaan: RPMTahapan;
    inti: RPMTahapan;
    penutup: RPMTahapan;
  };
  asesmen: {
    diagnostik: string;
    formatif: string;
    sumatif: string;
  };
  refleksiGuruDanMurid: {
    refleksiGuru: string;
    refleksiMurid: string;
  };
}

export interface PresensiData {
  hadir: number;
  sakit: number;
  izin: number;
  alpa: number;
}

export interface JurnalEntry {
  id: string;
  tanggal: string;
  jamKe: string;
  mapel: string;
  kelasFase: string;
  materiPokok: string;
  tpText: string;
  materiTp?: string;
  ringkasanKegiatan: {
    pembukaan: string;
    inti: string;
    penutup: string;
  };
  presensi?: PresensiData;
  refleksiKejadianHarian: string;
  saranTindakLanjut?: string;
}
