'use client';

import { TPelatihanFilters } from '@/hooks/admin/pelatihan/type.d';
import { CATEGORY_LABELS } from '@/hooks/admin/pelatihan/constant';

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];

type Props = {
  filters: TPelatihanFilters;
  onFilterChange: (filters: TPelatihanFilters) => void;
};

export default function PelatihanFilters({ filters, onFilterChange }: Props) {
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

  const handleFreeToggle = (value: string) => {
    const isFree =
      value === 'free' ? true : value === 'paid' ? false : undefined;
    onFilterChange({
      ...filters,
      isFree,
      page: 1,
    });
  };

  const handleReset = () => {
    onFilterChange({ page: 1, limit: filters.limit });
  };

  const hasActiveFilters =
    filters.search ||
    filters.category ||
    filters.status ||
    filters.isFree !== undefined;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari nama pelatihan atau instruktur..."
        value={filters.search || ''}
        onChange={handleSearch}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 w-64"
      />

      <select
        value={filters.category || ''}
        onChange={(e) => handleSelect('category', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Kategori</option>
        {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>

      <select
        value={filters.status || ''}
        onChange={(e) => handleSelect('status', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Status</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>

      <select
        value={
          filters.isFree === true
            ? 'free'
            : filters.isFree === false
            ? 'paid'
            : ''
        }
        onChange={(e) => handleFreeToggle(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Harga</option>
        <option value="free">Gratis</option>
        <option value="paid">Berbayar</option>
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
