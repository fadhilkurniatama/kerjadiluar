'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  TTes,
  TTesForm,
  TTesType,
  TTesLevel,
} from '@/hooks/admin/tes-sertifikasi/type.d';

const TYPE_OPTIONS: { value: TTesType; label: string }[] = [
  { value: 'bahasa', label: 'Bahasa' },
  { value: 'teknis', label: 'Teknis' },
  { value: 'keahlian', label: 'Keahlian' },
];

const LEVEL_OPTIONS: { value: TTesLevel; label: string }[] = [
  { value: 'N5', label: 'JLPT N5' },
  { value: 'N4', label: 'JLPT N4' },
  { value: 'N3', label: 'JLPT N3' },
  { value: 'N2', label: 'JLPT N2' },
  { value: 'N1', label: 'JLPT N1' },
  { value: 'TOPIK1', label: 'TOPIK 1' },
  { value: 'TOPIK2', label: 'TOPIK 2' },
  { value: 'TOPIK3', label: 'TOPIK 3' },
  { value: 'TOPIK4', label: 'TOPIK 4' },
  { value: 'TOPIK5', label: 'TOPIK 5' },
  { value: 'TOPIK6', label: 'TOPIK 6' },
  { value: 'basic', label: 'Basic' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const DEFAULT_FORM: TTesForm = {
  name: '',
  type: 'bahasa',
  level: 'N3',
  duration: '',
  passingScore: 70,
  price: 0,
  isFree: true,
  schedule: '',
  isRequired: false,
  description: '',
  status: 'draft',
};

type Props = {
  open: boolean;
  editData?: TTes | null;
  onClose: () => void;
  onSubmit: (data: TTesForm) => void;
  isLoading?: boolean;
};

export default function TesForm({
  open,
  editData,
  onClose,
  onSubmit,
  isLoading,
}: Props) {
  const [form, setForm] = useState<TTesForm>(DEFAULT_FORM);

  useEffect(() => {
    if (editData) {
      const { id, typeLabel, participantCount, passRate, createdAt, ...rest } =
        editData;
      setForm(rest);
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [editData, open]);

  if (!open) return null;

  const set = (key: keyof TTesForm, value: unknown) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {editData ? 'Edit Tes' : 'Tambah Tes Baru'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nama Tes *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              placeholder="Contoh: JLPT N3 — Bahasa Jepang Menengah"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Tipe *
              </label>
              <select
                value={form.type}
                onChange={(e) => set('type', e.target.value as TTesType)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              >
                {TYPE_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Level *
              </label>
              <select
                value={form.level}
                onChange={(e) => set('level', e.target.value as TTesLevel)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              >
                {LEVEL_OPTIONS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Durasi *
              </label>
              <input
                required
                value={form.duration}
                onChange={(e) => set('duration', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
                placeholder="Contoh: 90 menit"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Passing Score *
              </label>
              <input
                required
                type="number"
                min={0}
                value={form.passingScore}
                onChange={(e) => set('passingScore', Number(e.target.value))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Jadwal *
              </label>
              <input
                required
                type="datetime-local"
                value={form.schedule ? form.schedule.slice(0, 16) : ''}
                onChange={(e) =>
                  set('schedule', new Date(e.target.value).toISOString())
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Status *
              </label>
              <select
                value={form.status}
                onChange={(e) => set('status', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFree}
                onChange={(e) => {
                  set('isFree', e.target.checked);
                  if (e.target.checked) set('price', 0);
                }}
                className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-sm font-medium text-gray-700">Gratis</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isRequired}
                onChange={(e) => set('isRequired', e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-sm font-medium text-gray-700">Wajib</span>
            </label>
          </div>

          {!form.isFree && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Biaya (Rp)
              </label>
              <input
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => set('price', Number(e.target.value))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Deskripsi
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none resize-none"
              placeholder="Deskripsi singkat tentang tes ini..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading
                ? 'Menyimpan...'
                : editData
                ? 'Simpan Perubahan'
                : 'Tambah Tes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
