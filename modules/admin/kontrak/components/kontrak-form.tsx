'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Upload } from 'lucide-react';
import {
  TKontrak,
  TKontrakForm,
  TKontrakType,
  TKontrakStatus,
} from '@/hooks/admin/kontrak/type.d';

const TYPE_OPTIONS: { value: TKontrakType; label: string }[] = [
  { value: 'program', label: 'Kontrak Program' },
  { value: 'kerja-ln', label: 'Kontrak Kerja LN' },
];

const STATUS_OPTIONS: { value: TKontrakStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'in-review', label: 'In Review' },
  { value: 'pending-signature', label: 'Pending Signature' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Selesai' },
  { value: 'terminated', label: 'Terminated' },
];

const EMPTY_FORM: TKontrakForm = {
  type: 'program',
  participantId: '',
  company: '',
  position: '',
  duration: '',
  startDate: '',
  endDate: '',
  salary: '',
  benefits: [],
  documentUrl: '',
  status: 'draft',
};

type Props = {
  initial?: TKontrak | null;
  onSubmit: (data: TKontrakForm) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export default function KontrakForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
}: Props) {
  const [form, setForm] = useState<TKontrakForm>(EMPTY_FORM);
  const [benefitInput, setBenefitInput] = useState('');

  useEffect(() => {
    if (initial) {
      setForm({
        type: initial.type,
        participantId: initial.participantId,
        company: initial.company,
        position: initial.position,
        duration: initial.duration,
        startDate: initial.startDate,
        endDate: initial.endDate,
        salary: initial.salary,
        benefits: initial.benefits,
        documentUrl: initial.documentUrl || '',
        status: initial.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initial]);

  const set = (key: keyof TKontrakForm, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const addBenefit = () => {
    if (!benefitInput.trim()) return;
    setForm((f) => ({ ...f, benefits: [...f.benefits, benefitInput.trim()] }));
    setBenefitInput('');
  };

  const removeBenefit = (i: number) =>
    setForm((f) => ({
      ...f,
      benefits: f.benefits.filter((_, idx) => idx !== i),
    }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputCls =
    'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500';
  const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>
            Tipe Kontrak <span className="text-red-500">*</span>
          </label>
          <select
            value={form.type}
            onChange={(e) => set('type', e.target.value)}
            className={inputCls}
            required
          >
            {TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            className={inputCls}
            required
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>
            ID Peserta <span className="text-red-500">*</span>
          </label>
          <input
            value={form.participantId}
            onChange={(e) => set('participantId', e.target.value)}
            className={inputCls}
            placeholder="p-001"
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Perusahaan <span className="text-red-500">*</span>
          </label>
          <input
            value={form.company}
            onChange={(e) => set('company', e.target.value)}
            className={inputCls}
            placeholder="Nama perusahaan"
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Posisi <span className="text-red-500">*</span>
          </label>
          <input
            value={form.position}
            onChange={(e) => set('position', e.target.value)}
            className={inputCls}
            placeholder="Posisi pekerjaan"
            required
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
            placeholder="12 bulan"
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Tanggal Mulai <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => set('startDate', e.target.value)}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Tanggal Selesai <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => set('endDate', e.target.value)}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className={labelCls}>
            Gaji <span className="text-red-500">*</span>
          </label>
          <input
            value={form.salary}
            onChange={(e) => set('salary', e.target.value)}
            className={inputCls}
            placeholder="JPY 180,000/bulan"
            required
          />
        </div>
        <div>
          <label className={labelCls}>URL Dokumen PDF</label>
          <div className="flex gap-2">
            <input
              value={form.documentUrl || ''}
              onChange={(e) => set('documentUrl', e.target.value)}
              className={inputCls}
              placeholder="/docs/kontrak.pdf (mock)"
            />
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              <Upload className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div>
        <label className={labelCls}>Benefits</label>
        <div className="flex gap-2 mb-2">
          <input
            value={benefitInput}
            onChange={(e) => setBenefitInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && (e.preventDefault(), addBenefit())
            }
            className={inputCls}
            placeholder="Tambah benefit, tekan Enter"
          />
          <button
            type="button"
            onClick={addBenefit}
            className="flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {form.benefits.map((b, i) => (
            <span
              key={i}
              className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700"
            >
              {b}
              <button type="button" onClick={() => removeBenefit(i)}>
                <X className="h-3 w-3" />
              </button>
            </span>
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
          {isLoading
            ? 'Menyimpan...'
            : initial
            ? 'Simpan Perubahan'
            : 'Buat Kontrak'}
        </button>
      </div>
    </form>
  );
}
