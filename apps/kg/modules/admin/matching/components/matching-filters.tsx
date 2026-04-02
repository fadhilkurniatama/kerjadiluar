'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { TMatchingFilters } from '../../../../hooks/admin/matching';

interface Props {
  filters: TMatchingFilters;
  onFilterChange: (filters: TMatchingFilters) => void;
}

export function MatchingFilters({ filters, onFilterChange }: Props) {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({ ...filters, search: localSearch, page: 1 });
  };

  const handleStatusChange = (status: string) => {
    onFilterChange({
      ...filters,
      status: status === 'all' ? undefined : (status as any),
      page: 1,
    });
  };

  const handleScoreChange = (minScore: number) => {
    onFilterChange({ ...filters, minScore, page: 1 });
  };

  return (
    <div className="bg-white p-4 rounded-lg border space-y-4">
      <div className="flex items-center gap-2 text-gray-700 font-medium">
        <Filter className="w-4 h-4" />
        Filter & Pencarian
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Cari peserta, lowongan, atau perusahaan..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </form>

        {/* Status Filter */}
        <select
          value={filters.status || 'all'}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">Semua Status</option>
          <option value="suggested">Disarankan</option>
          <option value="approved">Disetujui</option>
          <option value="rejected">Ditolak</option>
        </select>

        {/* Score Filter */}
        <div className="space-y-2">
          <label className="text-sm text-gray-600">
            Skor Minimum: {filters.minScore || 0}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={filters.minScore || 0}
            onChange={(e) => handleScoreChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
