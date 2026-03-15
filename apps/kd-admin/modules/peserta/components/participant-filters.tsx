'use client';

import { PIPELINE_STEPS } from '../../../types/pipeline';
import { COUNTRIES } from '../../../types/common';
import { TParticipantFilters } from '../../../hooks/peserta/type.d';

const PAKET_OPTIONS = ['Starter', 'Basic', 'Professional', 'Premium', 'Enterprise'];
const STATUS_OPTIONS = [
  { value: 'active', label: 'Aktif' },
  { value: 'inactive', label: 'Nonaktif' },
  { value: 'suspended', label: 'Suspended' },
];

type Props = {
  filters: TParticipantFilters;
  onFilterChange: (filters: TParticipantFilters) => void;
};

export default function ParticipantFilters({ filters, onFilterChange }: Props) {
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleSelect = (key: string, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value || undefined,
      page: 1,
    });
  };

  const handleReset = () => {
    onFilterChange({ page: 1, limit: filters.limit });
  };

  const hasActiveFilters = filters.search || filters.stage || filters.country || filters.paket || filters.status;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari nama atau email..."
        value={filters.search || ''}
        onChange={handleSearch}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 w-64"
      />

      <select
        value={filters.stage || ''}
        onChange={(e) => handleSelect('stage', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Tahap</option>
        {PIPELINE_STEPS.map((s) => (
          <option key={s.step} value={s.step}>
            {s.label}
          </option>
        ))}
      </select>

      <select
        value={filters.country || ''}
        onChange={(e) => handleSelect('country', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Negara</option>
        {Object.entries(COUNTRIES).map(([key, val]) => (
          <option key={key} value={key}>
            {val.flag} {val.label}
          </option>
        ))}
      </select>

      <select
        value={filters.paket || ''}
        onChange={(e) => handleSelect('paket', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Paket</option>
        {PAKET_OPTIONS.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      <select
        value={filters.status || ''}
        onChange={(e) => handleSelect('status', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Status</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      {hasActiveFilters && (
        <button
          onClick={handleReset}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Reset
        </button>
      )}
    </div>
  );
}
