'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TSolusiItem, TSolusiForm } from '@/hooks/admin/konten/type.d';
import { SOLUSI_CATEGORY_LABELS } from '@/hooks/admin/konten/constant';

type Props = {
  item?: TSolusiItem | null;
  onSave: (form: TSolusiForm) => void;
  onClose: () => void;
  isSaving: boolean;
};

const BLANK: TSolusiForm = { title: '', description: '', category: 'persiapan', isActive: true };

export default function SolusiForm({ item, onSave, onClose, isSaving }: Props) {
  const [form, setForm] = useState<TSolusiForm>(BLANK);

  useEffect(() => {
    setForm(item ? { title: item.title, description: item.description, category: item.category, isActive: item.isActive } : BLANK);
  }, [item]);

  const set = (k: keyof TSolusiForm, v: unknown) => setForm((f) => ({ ...f, [k]: v }));
  const isValid = form.title.trim() && form.description.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="font-semibold text-gray-900">{item ? 'Edit Solusi' : 'Tambah Solusi'}</h3>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Judul</label>
            <input value={form.title} onChange={(e) => set('title', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Nama solusi" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Deskripsi</label>
            <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none resize-none" placeholder="Deskripsi singkat..." />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Kategori</label>
            <select value={form.category} onChange={(e) => set('category', e.target.value as TSolusiForm['category'])}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
              {(Object.keys(SOLUSI_CATEGORY_LABELS) as TSolusiItem['category'][]).map((c) => (
                <option key={c} value={c}>{SOLUSI_CATEGORY_LABELS[c]}</option>
              ))}
            </select>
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
