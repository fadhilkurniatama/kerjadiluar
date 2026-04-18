'use client';

import { TMatchingFilters } from '@/hooks/admin/matching/type.d';
import { COUNTRIES } from '@/types/common';

type Props = {
  filters: TMatchingFilters;
  onFilterChange: (f: TMatchingFilters) => void;
};

const STATUS_OPTIONS = [
  { value: '', label: 'Semua Status' },
  { value: 'suggested', label: 'Menunggu Review' },
  { value: 'approved', label: 'Disetujui' },
  { value: 'rejected', label: 'Ditolak' },
];

const SCORE_OPTIONS = [
  { value: 0, label: 'Semua Skor' },
  { value: 60, label: '≥ 60%' },
  { value: 70, label: '≥ 70%' },
  { value: 80, label: '≥ 80%' },
  { value: 90, label: '≥ 90%' },
];

export default function MatchingFilters({ filters, onFilterChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <input
        type="text"
        placeholder="Cari peserta, lowongan, perusahaan..."
        value={filters.search || ''}
        onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
        className="h-10 w-64 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:border-red-400 focus:outline-none"
      />

      <select
        value={filters.status || ''}
        onChange={(e) =>
          onFilterChange({
            ...filters,
            status: (e.target.value as TMatchingFilters['status']) || undefined,
            page: 1,
          })
        }
        className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:border-red-400 focus:outline-none"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <select
        value={filters.country || ''}
        onChange={(e) =>
          onFilterChange({
            ...filters,
            country: (e.target.value as TMatchingFilters['country']) || undefined,
            page: 1,
          })
        }
        className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:border-red-400 focus:outline-none"
      >
        <option value="">Semua Negara</option>
        {Object.entries(COUNTRIES).map(([key, val]) => (
          <option key={key} value={key}>
            {val.flag} {val.label}
          </option>
        ))}
      </select>

      <select
        value={filters.minScore || 0}
        onChange={(e) =>
          onFilterChange({
            ...filters,
            minScore: Number(e.target.value) || undefined,
            page: 1,
          })
        }
        className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:border-red-400 focus:outline-none"
      >
        {SCORE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
