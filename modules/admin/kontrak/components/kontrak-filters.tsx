'use client';

import {
  TKontrakFilters,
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

type Props = {
  filters: TKontrakFilters;
  onFilterChange: (f: TKontrakFilters) => void;
};

export default function KontrakFilters({ filters, onFilterChange }: Props) {
  const set = (key: string, value: string) =>
    onFilterChange({ ...filters, [key]: value || undefined, page: 1 });

  const hasActive = filters.search || filters.type || filters.status;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari peserta, perusahaan, posisi..."
        value={filters.search || ''}
        onChange={(e) => set('search', e.target.value)}
        className="w-64 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
      />
      <select
        value={filters.type || ''}
        onChange={(e) => set('type', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Tipe</option>
        {TYPE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={filters.status || ''}
        onChange={(e) => set('status', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Status</option>
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hasActive && (
        <button
          onClick={() => onFilterChange({ page: 1, limit: filters.limit })}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Reset
        </button>
      )}
    </div>
  );
}
