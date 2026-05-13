'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TKomunitas, TKomunitasForm } from '@/hooks/admin/komunitas/type.d';

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (form: TKomunitasForm) => void;
  isLoading: boolean;
  editData?: TKomunitas | null;
};

const BLANK: TKomunitasForm = {
  name: '',
  country: 'jp',
  description: '',
  status: 'active',
};

export default function KomunitasForm({
  open,
  onClose,
  onSubmit,
  isLoading,
  editData,
}: Props) {
  const [form, setForm] = useState<TKomunitasForm>(BLANK);

  useEffect(() => {
    setForm(
      editData
        ? {
            name: editData.name,
            country: editData.country,
            description: editData.description,
            status: editData.status,
          }
        : BLANK
    );
  }, [editData, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            {editData ? 'Edit Komunitas' : 'Tambah Komunitas'}
          </h2>
          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-400" />
          </button>
        </div>
        <div className="space-y-4 p-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nama Komunitas
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-red-400 focus:outline-none"
              placeholder="cth. Komunitas Indonesia di Jepang"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Negara
            </label>
            <select
              value={form.country}
              onChange={(e) =>
                setForm({
                  ...form,
                  country: e.target.value as TKomunitasForm['country'],
                })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-red-400 focus:outline-none"
            >
              <option value="jp">🇯🇵 Jepang</option>
              <option value="kr">🇰🇷 Korea Selatan</option>
              <option value="all">🌏 Semua (Alumni)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Deskripsi
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-red-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as 'active' | 'inactive',
                })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-red-400 focus:outline-none"
            >
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Batal
          </button>
          <button
            onClick={() => onSubmit(form)}
            disabled={isLoading || !form.name}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading
              ? 'Menyimpan...'
              : editData
              ? 'Simpan Perubahan'
              : 'Tambah Komunitas'}
          </button>
        </div>
      </div>
    </div>
  );
}
