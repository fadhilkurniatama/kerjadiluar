'use client';

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

type FormData = {
  namaAyah: string;
  namaIbu: string;
  pekerjaanAyah: string;
  pekerjaanIbu: string;
  noHpKeluarga: string;
  alamatKeluarga: string;
  namaKontak: string;
  hubunganKontak: string;
  noHpKontak: string;
};

const EMPTY: FormData = {
  namaAyah: '',
  namaIbu: '',
  pekerjaanAyah: '',
  pekerjaanIbu: '',
  noHpKeluarga: '',
  alamatKeluarga: '',
  namaKontak: '',
  hubunganKontak: '',
  noHpKontak: '',
};
const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100 transition-all';
const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

export const FormKeluarga = () => {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [saved, setSaved] = useState(false);

  const set = (k: keyof FormData, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSaved(false);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.namaAyah.trim()) e.namaAyah = 'Wajib diisi';
    if (!form.namaIbu.trim()) e.namaIbu = 'Wajib diisi';
    if (!form.noHpKeluarga.trim()) e.noHpKeluarga = 'Wajib diisi';
    if (!form.alamatKeluarga.trim()) e.alamatKeluarga = 'Wajib diisi';
    if (!form.namaKontak.trim()) e.namaKontak = 'Wajib diisi';
    if (!form.noHpKontak.trim()) e.noHpKontak = 'Wajib diisi';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">
          Informasi Keluarga
        </h2>
        <p className="text-sm text-gray-500">
          Lengkapi data keluarga dan kontak darurat.
        </p>
      </div>

      {/* Data Orang Tua */}
      <div className="rounded-xl border border-gray-200 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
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
              placeholder="Nama lengkap ayah"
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
              placeholder="Nama lengkap ibu"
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
              placeholder="Pekerjaan ayah"
            />
          </div>
          <div>
            <label className={labelCls}>Pekerjaan Ibu</label>
            <input
              value={form.pekerjaanIbu}
              onChange={(e) => set('pekerjaanIbu', e.target.value)}
              className={inputCls}
              placeholder="Pekerjaan ibu"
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
              placeholder="Alamat lengkap keluarga"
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
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
          Kontak Darurat
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>
              Nama Kontak Darurat <span className="text-red-500">*</span>
            </label>
            <input
              value={form.namaKontak}
              onChange={(e) => set('namaKontak', e.target.value)}
              className={inputCls}
              placeholder="Nama lengkap"
            />
            {errors.namaKontak && (
              <p className="text-xs text-red-500 mt-1">{errors.namaKontak}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>Hubungan</label>
            <select
              value={form.hubunganKontak}
              onChange={(e) => set('hubunganKontak', e.target.value)}
              className={inputCls}
            >
              <option value="">Pilih hubungan</option>
              {[
                'Ayah',
                'Ibu',
                'Kakak',
                'Adik',
                'Suami/Istri',
                'Paman/Bibi',
                'Teman',
                'Lainnya',
              ].map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>
              No HP Kontak Darurat <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.noHpKontak}
              onChange={(e) => set('noHpKontak', e.target.value)}
              className={inputCls}
              placeholder="08xxxxxxxxxx"
            />
            {errors.noHpKontak && (
              <p className="text-xs text-red-500 mt-1">{errors.noHpKontak}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end items-center gap-4 pt-2 border-t border-gray-100">
        {saved && (
          <span className="flex items-center gap-1 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" /> Data berhasil disimpan
          </span>
        )}
        <button
          type="submit"
          className="rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
        >
          Simpan Perubahan
        </button>
      </div>
    </form>
  );
};
