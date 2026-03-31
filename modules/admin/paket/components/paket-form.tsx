'use client';

import { useState, useEffect } from 'react';
import { X, Plus, GripVertical } from 'lucide-react';
import { TPaket, TPaketForm } from '@/hooks/admin/paket/type.d';

const EMPTY: TPaketForm = {
  name: '',
  price: 0,
  duration: '',
  description: '',
  features: [],
  isPopular: false,
  isEnterprise: false,
  status: 'active',
};

type Props = {
  initial?: TPaket | null;
  onSubmit: (d: TPaketForm) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export default function PaketForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
}: Props) {
  const [form, setForm] = useState<TPaketForm>(EMPTY);
  const [featureInput, setFeatureInput] = useState('');

  useEffect(() => {
    setForm(
      initial
        ? {
            name: initial.name,
            price: initial.price,
            duration: initial.duration,
            description: initial.description,
            features: [...initial.features],
            isPopular: initial.isPopular,
            isEnterprise: initial.isEnterprise,
            status: initial.status,
          }
        : EMPTY
    );
  }, [initial]);

  const set = (key: keyof TPaketForm, value: string | number | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));
  const addFeature = () => {
    if (!featureInput.trim()) return;
    setForm((f) => ({ ...f, features: [...f.features, featureInput.trim()] }));
    setFeatureInput('');
  };
  const removeFeature = (i: number) =>
    setForm((f) => ({
      ...f,
      features: f.features.filter((_, idx) => idx !== i),
    }));
  const moveFeature = (i: number, dir: -1 | 1) => {
    const arr = [...form.features];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    setForm((f) => ({ ...f, features: arr }));
  };

  const inputCls =
    'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none';
  const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>
            Nama Paket <span className="text-red-500">*</span>
          </label>
          <input
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            className={inputCls}
            placeholder="Premium"
            required
          />
        </div>
        <div>
          <label className={labelCls}>Harga (Rp) — 0 untuk gratis</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => set('price', Number(e.target.value))}
            className={inputCls}
            min={0}
          />
        </div>
        <div>
          <label className={labelCls}>
            Durasi <span className="text-red-500">*</span>
          </label>
          <input
            value={form.duration}
            onChange={(e) => set('duration', e.target.value)}
            className={inputCls}
            placeholder="6 bulan / Custom"
            required
          />
        </div>
        <div>
          <label className={labelCls}>Status</label>
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            className={inputCls}
          >
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>
            Deskripsi <span className="text-red-500">*</span>
          </label>
          <textarea
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            className={inputCls}
            rows={2}
            required
          />
        </div>
      </div>

      {/* Toggles */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isPopular}
            onChange={(e) => set('isPopular', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-red-600"
          />
          <span className="text-sm text-gray-700">Tandai sebagai Populer</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isEnterprise}
            onChange={(e) => set('isEnterprise', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-red-600"
          />
          <span className="text-sm text-gray-700">Paket Enterprise</span>
        </label>
      </div>

      {/* Features */}
      <div>
        <label className={labelCls}>Fitur</label>
        <div className="flex gap-2 mb-2">
          <input
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && (e.preventDefault(), addFeature())
            }
            className={inputCls}
            placeholder="Tambah fitur, tekan Enter"
          />
          <button
            type="button"
            onClick={addFeature}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-1">
          {form.features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-1.5 text-sm"
            >
              <GripVertical className="h-4 w-4 text-gray-300 cursor-grab" />
              <span className="flex-1">{f}</span>
              <button
                type="button"
                onClick={() => moveFeature(i, -1)}
                disabled={i === 0}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => moveFeature(i, 1)}
                disabled={i === form.features.length - 1}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-30"
              >
                ↓
              </button>
              <button type="button" onClick={() => removeFeature(i)}>
                <X className="h-3.5 w-3.5 text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
        >
          {isLoading ? 'Menyimpan...' : initial ? 'Simpan' : 'Buat Paket'}
        </button>
      </div>
    </form>
  );
}
