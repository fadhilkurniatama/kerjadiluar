'use client';

import { Search, X } from 'lucide-react';
import { TLowonganFilters } from '@/hooks/admin/lowongan';

type LowonganFiltersProps = {
  filters: TLowonganFilters;
  onFilterChange: (filters: TLowonganFilters) => void;
};

export function LowonganFilters({ filters, onFilterChange }: LowonganFiltersProps) {
  const handleReset = () => {
    onFilterChange({});
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari judul atau perusahaan..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
          />
        </div>

        {/* Country Filter */}
        <select
          value={filters.country || ''}
          onChange={(e) => onFilterChange({ ...filters, country: e.target.value as any, page: 1 })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
        >
          <option value="">Semua Negara</option>
          <option value="jp">Jepang</option>
          <option value="kr">Korea Selatan</option>
        </select>

        {/* Type Filter */}
        <select
          value={filters.type || ''}
          onChange={(e) => onFilterChange({ ...filters, type: e.target.value as any, page: 1 })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
        >
          <option value="">Semua Tipe</option>
          <option value="full-time">Full-time</option>
          <option value="contract">Contract</option>
        </select>

        {/* Status Filter */}
        <select
          value={filters.status || ''}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value as any, page: 1 })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
        >
          <option value="">Semua Status</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Reset Button */}
      {(filters.search || filters.country || filters.type || filters.status) && (
        <button
          onClick={handleReset}
          className="mt-4 flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
          Reset Filter
        </button>
      )}
    </div>
  );
}
