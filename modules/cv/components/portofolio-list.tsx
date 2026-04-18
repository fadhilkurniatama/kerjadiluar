'use client';

import { useState } from 'react';
import { Plus, Trash2, ExternalLink, X } from 'lucide-react';
import { TPortofolio, TPortofolioForm } from '@/hooks/cv/type.d';
import { useAddPortofolio, useDeletePortofolio } from '@/hooks/cv/hook';

const BLANK: TPortofolioForm = { judul: '', deskripsi: '', link: '' };

export default function PortofolioList({ items }: { items: TPortofolio[] }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<TPortofolioForm>(BLANK);
  const { mutate: add, isLoading: adding } = useAddPortofolio();
  const { mutate: del } = useDeletePortofolio();

  const handleAdd = () => {
    if (!form.judul.trim()) return;
    add(form, { onSuccess: () => { setShowForm(false); setForm(BLANK); } });
  };

  return (
    <div className="space-y-4">
      {items.map((p) => (
        <div key={p.id} className="rounded-xl border border-gray-200 bg-white p-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-semibold text-gray-900">{p.judul}</p>
            <p className="mt-0.5 text-sm text-gray-500">{p.deskripsi}</p>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-1 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700">
                <ExternalLink className="h-3 w-3" /> {p.link}
              </a>
            )}
          </div>
          <button onClick={() => del(p.id)} className="shrink-0 rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}

      {showForm ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 space-y-3">
          <input value={form.judul} onChange={(e) => setForm((f) => ({ ...f, judul: e.target.value }))}
            placeholder="Judul proyek" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          <textarea value={form.deskripsi} onChange={(e) => setForm((f) => ({ ...f, deskripsi: e.target.value }))}
            placeholder="Deskripsi singkat" rows={2} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none" />
          <input value={form.link} onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
            placeholder="Link (opsional)" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
          <div className="flex gap-2">
            <button onClick={handleAdd} disabled={adding}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
              {adding ? 'Menyimpan...' : 'Simpan'}
            </button>
            <button onClick={() => setShowForm(false)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <button onClick={() => setShowForm(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600">
          <Plus className="h-4 w-4" /> Tambah Portofolio
        </button>
      )}
    </div>
  );
}
