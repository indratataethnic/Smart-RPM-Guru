import React, { useState } from "react";
import { SchoolIdentity } from "../types";
import { X, Save, Building2, UserCheck, Calendar, ShieldCheck } from "lucide-react";

interface IdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  identity: SchoolIdentity;
  onSave: (updated: SchoolIdentity) => void;
}

export const IdentityModal: React.FC<IdentityModalProps> = ({
  isOpen,
  onClose,
  identity,
  onSave,
}) => {
  const [form, setForm] = useState<SchoolIdentity>(identity);

  if (!isOpen) return null;

  const handleChange = (field: keyof SchoolIdentity, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-900">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-800 rounded-lg border border-emerald-700">
              <Building2 className="w-5 h-5 text-emerald-100" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Pengaturan Identitas Sekolah & Dokumen</h3>
              <p className="text-xs text-emerald-200/70">Data ini otomatis disematkan pada Kop & Tanda Tangan seluruh dokumen cetak</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-emerald-300 hover:text-white rounded-lg hover:bg-emerald-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Tahun Pelajaran & Semester */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm border-b border-slate-200 pb-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Tahun Pelajaran & Semester</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tahun Pelajaran
                </label>
                <div className="space-y-2">
                  <select
                    value={form.tahunPelajaran}
                    onChange={(e) => handleChange("tahunPelajaran", e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="2024/2025">2024/2025</option>
                    <option value="2025/2026">2025/2026</option>
                    <option value="2026/2027">2026/2027</option>
                    <option value="2027/2028">2027/2028</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Semester Aktif
                </label>
                <select
                  value={form.semester}
                  onChange={(e) => handleChange("semester", e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="1 (Ganjil)">1 (Ganjil)</option>
                  <option value="2 (Genap)">2 (Genap)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Satuan Pendidikan & Penetapan */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm border-b border-slate-200 pb-2">
              <Building2 className="w-4 h-4 text-teal-600" />
              <span>Satuan Pendidikan & Lokasi</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Satuan Pendidikan (Sekolah)
                </label>
                <input
                  type="text"
                  required
                  value={form.satuanPendidikan}
                  onChange={(e) => handleChange("satuanPendidikan", e.target.value)}
                  placeholder="Contoh: SD Negeri 1 Pembina"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kota / Kabupaten Penetapan
                </label>
                <input
                  type="text"
                  required
                  value={form.kotaPenetapan}
                  onChange={(e) => handleChange("kotaPenetapan", e.target.value)}
                  placeholder="Contoh: Jakarta / Surabaya / Bandung"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tanggal Penetapan Dokumen
                </label>
                <input
                  type="text"
                  required
                  value={form.tanggalPenetapan}
                  onChange={(e) => handleChange("tanggalPenetapan", e.target.value)}
                  placeholder="Contoh: 15 Juli 2026"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Identitas Guru & Kepala Sekolah */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm border-b border-slate-200 pb-2">
              <UserCheck className="w-4 h-4 text-indigo-600" />
              <span>Data Guru Pengampu & Kepala Sekolah (Penandatangan)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Guru */}
              <div className="bg-indigo-50/50 p-3.5 rounded-xl border border-indigo-100 space-y-3">
                <div className="text-xs font-bold text-indigo-900">Guru Kelas / Mata Pelajaran</div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Nama Lengkap & Gelar Guru
                  </label>
                  <input
                    type="text"
                    required
                    value={form.namaGuru}
                    onChange={(e) => handleChange("namaGuru", e.target.value)}
                    placeholder="Nama Guru, S.Pd."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    NIP Guru (Gunakan '-' jika belum ada)
                  </label>
                  <input
                    type="text"
                    value={form.nipGuru}
                    onChange={(e) => handleChange("nipGuru", e.target.value)}
                    placeholder="19850101 201001 1 001"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Kepala Sekolah */}
              <div className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 space-y-3">
                <div className="text-xs font-bold text-emerald-900">Kepala Sekolah</div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Nama Lengkap & Gelar Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    required
                    value={form.namaKepalaSekolah}
                    onChange={(e) => handleChange("namaKepalaSekolah", e.target.value)}
                    placeholder="Nama Kepala Sekolah, M.Pd."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    NIP Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    value={form.nipKepalaSekolah}
                    onChange={(e) => handleChange("nipKepalaSekolah", e.target.value)}
                    placeholder="19780312 200501 2 003"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-lg shadow-md shadow-orange-500/20 flex items-center space-x-1.5 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Identitas</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
