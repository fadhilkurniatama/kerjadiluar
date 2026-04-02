'use client';

import { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';
import {
  TPembiayaanSkema,
  TPembiayaanSkemaForm,
  TPembiayaanType,
} from '@/hooks/admin/pembiayaan/type.d';

const EMPTY: TPembiayaanSkemaForm = {
  name: '',
  type: 'cicilan',
  description: '',
  terms: [],
  minAmount: 0,
  maxAmount: 0,
  interestRate: 0,
  status: 'active',
};

type Props = {
  initial?: TPembiayaanSkema | null;
  onSubmit: (d: TPembiayaanSkemaForm) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export default function SkemaForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
}: Props) {
  const [form, setForm] = useState<TPembiayaanSkemaForm>(EMPTY);
  const [termInput, setTermInput] = useState('');

  useEffect(() => {
    setForm(
      initial
        ? {
            name: initial.name,
            type: initial.type,
            description: initial.description,
            terms: initial.terms,
            minAmount: initial.minAmount,
            maxAmount: initial.maxAmount,
            interestRate: initial.interestRate,
            status: initial.status,
          }
        : EMPTY
    );
  }, [initial]);

  const set = (key: keyof TPembiayaanSkemaForm, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));
  const addTerm = () => {
    if (!termInput.trim()) return;
    setForm((f) => ({ ...f, terms: [...f.terms, termInput.trim()] }));
    setTermInput('');
  };
  const removeTerm = (i: number) =>
    setForm((f) => ({ ...f, terms: f.terms.filter((_, idx) => idx !== i) }));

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
        <div className="sm:col-span-2">
          <label className={labelCls}>
            Nama Skema <span className="text-red-500">*</span>
          </label>
          <input
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            className={inputCls}
            placeholder="Nama skema pembiayaan"
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Tipe <span className="text-red-500">*</span>
          </label>
          <select
            value={form.type}
            onChange={(e) => set('type', e.target.value as TPembiayaanType)}
            className={inputCls}
          >
            <option value="cicilan">Cicilan</option>
            <option value="beasiswa">Beasiswa</option>
            <option value="sponsor">Sponsor</option>
          </select>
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
        <div>
          <label className={labelCls}>
            Min Amount (Rp) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={form.minAmount}
            onChange={(e) => set('minAmount', Number(e.target.value))}
            className={inputCls}
            min={0}
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Max Amount (Rp) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={form.maxAmount}
            onChange={(e) => set('maxAmount', Number(e.target.value))}
            className={inputCls}
            min={0}
            required
          />
        </div>
        <div>
          <label className={labelCls}>Bunga (%) — 0 untuk tanpa bunga</label>
          <input
            type="number"
            value={form.interestRate}
            onChange={(e) => set('interestRate', Number(e.target.value))}
            className={inputCls}
            min={0}
            max={100}
            step={0.1}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>
            Deskripsi <span className="text-red-500">*</span>
          </label>
          <textarea
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            className={inputCls}
            rows={3}
            required
          />
        </div>
      </div>
      <div>
        <label className={labelCls}>Syarat & Ketentuan</label>
        <div className="flex gap-2 mb-2">
          <input
            value={termInput}
            onChange={(e) => setTermInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && (e.preventDefault(), addTerm())
            }
            className={inputCls}
            placeholder="Tambah syarat, tekan Enter"
          />
          <button
            type="button"
            onClick={addTerm}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-1">
          {form.terms.map((t, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-1.5 text-sm"
            >
              <span>{t}</span>
              <button type="button" onClick={() => removeTerm(i)}>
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
          {isLoading ? 'Menyimpan...' : initial ? 'Simpan' : 'Buat Skema'}
        </button>
      </div>
    </form>
  );
}
