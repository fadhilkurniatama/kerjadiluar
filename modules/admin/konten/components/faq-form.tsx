'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TFaq, TFaqForm } from '@/hooks/admin/konten/type.d';

type Props = {
  item?: TFaq | null;
  onSave: (form: TFaqForm) => void;
  onClose: () => void;
  isSaving: boolean;
};

const BLANK: TFaqForm = { order: 1, question: '', answer: '', isActive: true };

export default function FaqForm({ item, onSave, onClose, isSaving }: Props) {
  const [form, setForm] = useState<TFaqForm>(BLANK);

  useEffect(() => {
    setForm(item ? { order: item.order, question: item.question, answer: item.answer, isActive: item.isActive } : BLANK);
  }, [item]);

  const set = (k: keyof TFaqForm, v: unknown) => setForm((f) => ({ ...f, [k]: v }));
  const isValid = form.question.trim() && form.answer.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="font-semibold text-gray-900">{item ? 'Edit FAQ' : 'Tambah FAQ'}</h3>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Urutan</label>
            <input type="number" min={1} value={form.order} onChange={(e) => set('order', Number(e.target.value))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Pertanyaan</label>
            <input value={form.question} onChange={(e) => set('question', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Pertanyaan yang sering diajukan..." />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Jawaban</label>
            <textarea rows={4} value={form.answer} onChange={(e) => set('answer', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none resize-none" placeholder="Jawaban lengkap..." />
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
