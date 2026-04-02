'use client';

import {
  TInterviewFilters,
  TInterviewStatus,
  TInterviewResult,
  TInterviewType,
} from '@/hooks/interview-awal/type.d';

type Props = {
  filters: TInterviewFilters;
  onChange: (f: TInterviewFilters) => void;
};

const STATUS_OPTIONS: { value: TInterviewStatus | ''; label: string }[] = [
  { value: '', label: 'Semua Status' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const RESULT_OPTIONS: { value: TInterviewResult | ''; label: string }[] = [
  { value: '', label: 'Semua Hasil' },
  { value: 'passed', label: 'Lulus' },
  { value: 'failed', label: 'Tidak Lulus' },
  { value: 'pending', label: 'Menunggu' },
];

const TYPE_OPTIONS: { value: TInterviewType | ''; label: string }[] = [
  { value: '', label: 'Semua Tipe' },
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'Offline' },
];

export default function InterviewFilters({ filters, onChange }: Props) {
  const set = (key: keyof TInterviewFilters, value: string) =>
    onChange({ ...filters, [key]: value || undefined });

  const hasActive =
    filters.search || filters.status || filters.result || filters.type;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari lowongan atau perusahaan..."
        value={filters.search || ''}
        onChange={(e) => set('search', e.target.value)}
        className="w-64 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <select
        value={filters.status || ''}
        onChange={(e) => set('status', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={filters.type || ''}
        onChange={(e) => set('type', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      >
        {TYPE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={filters.result || ''}
        onChange={(e) => set('result', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      >
        {RESULT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hasActive && (
        <button
          onClick={() => onChange({})}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Reset
        </button>
      )}
    </div>
  );
}
