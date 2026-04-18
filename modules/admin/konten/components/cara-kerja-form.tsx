'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TCaraKerjaStep, TCaraKerjaForm } from '@/hooks/admin/konten/type.d';

type Props = {
  item?: TCaraKerjaStep | null;
  onSave: (form: TCaraKerjaForm) => void;
  onClose: () => void;
  isSaving: boolean;
};

const BLANK: TCaraKerjaForm = { order: 1, title: '', description: '', icon: 'Star', isActive: true };

export default function CaraKerjaForm({ item, onSave, onClose, isSaving }: Props) {
  const [form, setForm] = useState<TCaraKerjaForm>(BLANK);

  useEffect(() => {
    setForm(item ? { order: item.order, title: item.title, description: item.description, icon: item.icon, isActive: item.isActive } : BLANK);
  }, [item]);

  const set = (k: keyof TCaraKerjaForm, v: unknown) => setForm((f) => ({ ...f, [k]: v }));
  const isValid = form.title.trim() && form.description.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="font-semibold text-gray-900">{item ? 'Edit Langkah' : 'Tambah Langkah'}</h3>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 px-6 py-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Urutan</label>
              <input type="number" min={1} value={form.order} onChange={(e) => set('order', Number(e.target.value))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Icon (Lucide)</label>
              <input value={form.icon} onChange={(e) => set('icon', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="cth: UserPlus" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Judul</label>
            <input value={form.title} onChange={(e) => set('title', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Judul langkah" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Deskripsi</label>
            <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none resize-none" placeholder="Deskripsi singkat..." />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={(e) => set('isActive', e.target.checked)} className="accent-blue-600" />
            <span className="text-sm text-gray-700">Tampilkan di landing page</span>
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-gray-100 px-6 py-4">
          <button onClick={onClose} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Batal</button>
          <button onClick={() => onSave(form)} disabled={!isValid || isSaving}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
            {isSaving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
}
