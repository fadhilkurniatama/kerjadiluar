'use client';

import {
  TTesFilters,
  TTesType,
  TTesLevel,
} from '@/hooks/admin/tes-sertifikasi/type.d';

const TYPE_OPTIONS: { value: TTesType; label: string }[] = [
  { value: 'bahasa', label: 'Bahasa' },
  { value: 'teknis', label: 'Teknis' },
  { value: 'keahlian', label: 'Keahlian' },
];

const LEVEL_OPTIONS: { value: TTesLevel; label: string }[] = [
  { value: 'N5', label: 'JLPT N5' },
  { value: 'N4', label: 'JLPT N4' },
  { value: 'N3', label: 'JLPT N3' },
  { value: 'N2', label: 'JLPT N2' },
  { value: 'N1', label: 'JLPT N1' },
  { value: 'TOPIK1', label: 'TOPIK 1' },
  { value: 'TOPIK2', label: 'TOPIK 2' },
  { value: 'TOPIK3', label: 'TOPIK 3' },
  { value: 'TOPIK4', label: 'TOPIK 4' },
  { value: 'TOPIK5', label: 'TOPIK 5' },
  { value: 'TOPIK6', label: 'TOPIK 6' },
  { value: 'basic', label: 'Basic' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];

type Props = {
  filters: TTesFilters;
  onFilterChange: (filters: TTesFilters) => void;
};

export default function TesFilters({ filters, onFilterChange }: Props) {
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleSelect = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value || undefined, page: 1 });
  };

  const handleRequired = (value: string) => {
    onFilterChange({
      ...filters,
      isRequired: value === '' ? undefined : value === 'true',
      page: 1,
    });
  };

  const handleReset = () => {
    onFilterChange({ page: 1, limit: filters.limit });
  };

  const hasActiveFilters =
    filters.search ||
    filters.type ||
    filters.level ||
    filters.isRequired !== undefined ||
    filters.status;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari nama tes..."
        value={filters.search || ''}
        onChange={handleSearch}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 w-56"
      />

      <select
        value={filters.type || ''}
        onChange={(e) => handleSelect('type', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Tipe</option>
        {TYPE_OPTIONS.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <select
        value={filters.level || ''}
        onChange={(e) => handleSelect('level', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Level</option>
        {LEVEL_OPTIONS.map((l) => (
          <option key={l.value} value={l.value}>
            {l.label}
          </option>
        ))}
      </select>

      <select
        value={
          filters.isRequired === undefined ? '' : String(filters.isRequired)
        }
        onChange={(e) => handleRequired(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Wajib / Opsional</option>
        <option value="true">Wajib</option>
        <option value="false">Opsional</option>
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
