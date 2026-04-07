'use client';

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

type FormKeluargaData = {
  namaAyah: string;
  namaIbu: string;
  pekerjaanAyah: string;
  pekerjaanIbu: string;
  noHpKeluarga: string;
  alamatKeluarga: string;
  namaKontakDarurat: string;
  hubunganKontakDarurat: string;
  noHpKontakDarurat: string;
};

const EMPTY: FormKeluargaData = {
  namaAyah: '',
  namaIbu: '',
  pekerjaanAyah: '',
  pekerjaanIbu: '',
  noHpKeluarga: '',
  alamatKeluarga: '',
  namaKontakDarurat: '',
  hubunganKontakDarurat: '',
  noHpKontakDarurat: '',
};

const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all';
const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

export const FormKeluarga = () => {
  const [form, setForm] = useState<FormKeluargaData>(EMPTY);
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<Partial<FormKeluargaData>>({});

  const set = (key: keyof FormKeluargaData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormKeluargaData> = {};
    if (!form.namaAyah.trim()) newErrors.namaAyah = 'Nama ayah wajib diisi';
    if (!form.namaIbu.trim()) newErrors.namaIbu = 'Nama ibu wajib diisi';
    if (!form.noHpKeluarga.trim())
      newErrors.noHpKeluarga = 'No HP keluarga wajib diisi';
    if (!form.alamatKeluarga.trim())
      newErrors.alamatKeluarga = 'Alamat keluarga wajib diisi';
    if (!form.namaKontakDarurat.trim())
      newErrors.namaKontakDarurat = 'Nama kontak darurat wajib diisi';
    if (!form.noHpKontakDarurat.trim())
      newErrors.noHpKontakDarurat = 'No HP kontak darurat wajib diisi';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // TODO: integrate with real API
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">
          Informasi Keluarga
        </h2>
        <p className="text-sm text-gray-500">
          Lengkapi data keluarga dan kontak darurat kamu.
        </p>
      </div>

      {/* Data Orang Tua */}
      <div className="rounded-xl border border-gray-200 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Data Orang Tua
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>
              Nama Ayah <span className="text-red-500">*</span>
            </label>
            <input
              value={form.namaAyah}
              onChange={(e) => set('namaAyah', e.target.value)}
              className={inputCls}
              placeholder="Masukkan nama ayah"
            />
            {errors.namaAyah && (
              <p className="text-xs text-red-500 mt-1">{errors.namaAyah}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              Nama Ibu <span className="text-red-500">*</span>
            </label>
            <input
              value={form.namaIbu}
              onChange={(e) => set('namaIbu', e.target.value)}
              className={inputCls}
              placeholder="Masukkan nama ibu"
            />
            {errors.namaIbu && (
              <p className="text-xs text-red-500 mt-1">{errors.namaIbu}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>Pekerjaan Ayah</label>
            <input
              value={form.pekerjaanAyah}
              onChange={(e) => set('pekerjaanAyah', e.target.value)}
              className={inputCls}
              placeholder="Masukkan pekerjaan ayah"
            />
          </div>
          <div>
            <label className={labelCls}>Pekerjaan Ibu</label>
            <input
              value={form.pekerjaanIbu}
              onChange={(e) => set('pekerjaanIbu', e.target.value)}
              className={inputCls}
              placeholder="Masukkan pekerjaan ibu"
            />
          </div>
          <div>
            <label className={labelCls}>
              No HP Keluarga <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.noHpKeluarga}
              onChange={(e) => set('noHpKeluarga', e.target.value)}
              className={inputCls}
              placeholder="08xxxxxxxxxx"
            />
            {errors.noHpKeluarga && (
              <p className="text-xs text-red-500 mt-1">{errors.noHpKeluarga}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>
              Alamat Keluarga <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.alamatKeluarga}
              onChange={(e) => set('alamatKeluarga', e.target.value)}
              className={inputCls}
              rows={3}
              placeholder="Masukkan alamat lengkap keluarga"
            />
            {errors.alamatKeluarga && (
              <p className="text-xs text-red-500 mt-1">
                {errors.alamatKeluarga}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Kontak Darurat */}
      <div className="rounded-xl border border-gray-200 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Kontak Darurat
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>
              Nama Kontak Darurat <span className="text-red-500">*</span>
            </label>
            <input
              value={form.namaKontakDarurat}
              onChange={(e) => set('namaKontakDarurat', e.target.value)}
              className={inputCls}
              placeholder="Nama lengkap kontak darurat"
            />
            {errors.namaKontakDarurat && (
              <p className="text-xs text-red-500 mt-1">
                {errors.namaKontakDarurat}
              </p>
            )}
          </div>
          <div>
            <label className={labelCls}>Hubungan</label>
            <select
              value={form.hubunganKontakDarurat}
              onChange={(e) => set('hubunganKontakDarurat', e.target.value)}
              className={inputCls}
            >
              <option value="">Pilih hubungan</option>
              <option value="Ayah">Ayah</option>
              <option value="Ibu">Ibu</option>
              <option value="Kakak">Kakak</option>
              <option value="Adik">Adik</option>
              <option value="Suami/Istri">Suami/Istri</option>
              <option value="Paman/Bibi">Paman/Bibi</option>
              <option value="Teman">Teman</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>
              No HP Kontak Darurat <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.noHpKontakDarurat}
              onChange={(e) => set('noHpKontakDarurat', e.target.value)}
              className={inputCls}
              placeholder="08xxxxxxxxxx"
            />
            {errors.noHpKontakDarurat && (
              <p className="text-xs text-red-500 mt-1">
                {errors.noHpKontakDarurat}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end items-center gap-4">
        {saved && (
          <span className="flex items-center gap-1 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" /> Data berhasil disimpan
          </span>
        )}
        <button
          type="submit"
          className="rounded-lg bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 transition-colors"
        >
          Simpan Perubahan
        </button>
      </div>
    </form>
  );
};
