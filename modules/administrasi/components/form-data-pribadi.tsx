'use client';

import { useState, useRef } from 'react';
import { Camera, CheckCircle } from 'lucide-react';

type FormData = {
  namaLengkap: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: 'MALE' | 'FEMALE' | '';
  alamat: string;
  noHp: string;
  email: string;
  pasFoto: File | null;
  pasFotoPreview: string;
};

const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100 transition-all';
const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

export const FormDataPribadi = () => {
  const [form, setForm] = useState<FormData>({
    namaLengkap: '',
    nik: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    alamat: '',
    noHp: '',
    email: 'user@email.com',
    pasFoto: null,
    pasFotoPreview: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [saved, setSaved] = useState(false);
  const fotoRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const handleFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setErrors((e) => ({ ...e, pasFoto: 'Hanya JPG/PNG yang diizinkan' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((e) => ({ ...e, pasFoto: 'Ukuran file maks 5MB' }));
      return;
    }
    const preview = URL.createObjectURL(file);
    setForm((f) => ({ ...f, pasFoto: file, pasFotoPreview: preview }));
    setErrors((e) => ({ ...e, pasFoto: '' }));
    setSaved(false);
  };

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.namaLengkap.trim()) e.namaLengkap = 'Nama lengkap wajib diisi';
    if (!form.nik.trim()) e.nik = 'NIK wajib diisi';
    else if (form.nik.length !== 16) e.nik = 'NIK harus 16 digit';
    if (!form.tempatLahir.trim()) e.tempatLahir = 'Tempat lahir wajib diisi';
    if (!form.tanggalLahir) e.tanggalLahir = 'Tanggal lahir wajib diisi';
    if (!form.jenisKelamin) e.jenisKelamin = 'Jenis kelamin wajib dipilih';
    if (!form.alamat.trim()) e.alamat = 'Alamat wajib diisi';
    if (!form.noHp.trim()) e.noHp = 'No HP wajib diisi';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Data Pribadi</h2>
        <p className="text-sm text-gray-500">
          Lengkapi data pribadi kamu dengan benar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pas Foto */}
        <div className="flex flex-col items-center gap-3">
          <div
            onClick={() => fotoRef.current?.click()}
            className="relative w-32 h-40 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-all overflow-hidden"
          >
            {form.pasFotoPreview ? (
              <img
                src={form.pasFotoPreview}
                alt="Pas Foto"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <Camera className="h-8 w-8 text-gray-400 mb-2" />
                <p className="text-xs text-gray-400 text-center px-2">
                  Klik untuk upload pas foto
                </p>
              </>
            )}
          </div>
          <p className="text-xs text-gray-400 text-center">
            JPG/PNG • Maks 5MB
            <br />
            Ukuran 3x4 atau 4x6
          </p>
          {errors.pasFoto && (
            <p className="text-xs text-red-500">{errors.pasFoto}</p>
          )}
          <input
            ref={fotoRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFoto}
            className="hidden"
          />
        </div>

        {/* Form Fields */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              value={form.namaLengkap}
              onChange={(e) => set('namaLengkap', e.target.value)}
              className={inputCls}
              placeholder="Sesuai KTP"
            />
            {errors.namaLengkap && (
              <p className="text-xs text-red-500 mt-1">{errors.namaLengkap}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              NIK <span className="text-red-500">*</span>
            </label>
            <input
              value={form.nik}
              onChange={(e) =>
                set('nik', e.target.value.replace(/\D/g, '').slice(0, 16))
              }
              className={inputCls}
              placeholder="16 digit NIK"
              maxLength={16}
            />
            {errors.nik && (
              <p className="text-xs text-red-500 mt-1">{errors.nik}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              Tempat Lahir <span className="text-red-500">*</span>
            </label>
            <input
              value={form.tempatLahir}
              onChange={(e) => set('tempatLahir', e.target.value)}
              className={inputCls}
              placeholder="Kota tempat lahir"
            />
            {errors.tempatLahir && (
              <p className="text-xs text-red-500 mt-1">{errors.tempatLahir}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              Tanggal Lahir <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={form.tanggalLahir}
              onChange={(e) => set('tanggalLahir', e.target.value)}
              className={inputCls}
            />
            {errors.tanggalLahir && (
              <p className="text-xs text-red-500 mt-1">{errors.tanggalLahir}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              Jenis Kelamin <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4 mt-2">
              {[
                { value: 'MALE', label: 'Laki-laki' },
                { value: 'FEMALE', label: 'Perempuan' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="jenisKelamin"
                    value={opt.value}
                    checked={form.jenisKelamin === opt.value}
                    onChange={(e) => set('jenisKelamin', e.target.value)}
                    className="accent-red-500"
                  />
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
            {errors.jenisKelamin && (
              <p className="text-xs text-red-500 mt-1">{errors.jenisKelamin}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>
              No HP <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.noHp}
              onChange={(e) => set('noHp', e.target.value)}
              className={inputCls}
              placeholder="08xxxxxxxxxx"
            />
            {errors.noHp && (
              <p className="text-xs text-red-500 mt-1">{errors.noHp}</p>
            )}
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input
              type="email"
              value={form.email}
              readOnly
              className={`${inputCls} bg-gray-50 text-gray-400 cursor-not-allowed`}
            />
            <p className="text-xs text-gray-400 mt-1">
              Email tidak dapat diubah
            </p>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>
              Alamat <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.alamat}
              onChange={(e) => set('alamat', e.target.value)}
              className={inputCls}
              rows={3}
              placeholder="Alamat lengkap sesuai KTP"
            />
            {errors.alamat && (
              <p className="text-xs text-red-500 mt-1">{errors.alamat}</p>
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
