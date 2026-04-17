'use client';

import { Search } from 'lucide-react';
import { TMatchFilters } from '@/hooks/matching';

interface MatchingFiltersProps {
  filters: TMatchFilters;
  onFilterChange: (filters: TMatchFilters) => void;
}

export default function MatchingFilters({ filters, onFilterChange }: MatchingFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari lowongan atau perusahaan..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-base focus:border-transparent"
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          />
        </div>

        <select
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-base focus:border-transparent"
          value={filters.status || ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              status: e.target.value as TMatchFilters['status'],
            })
          }
        >
          <option value="">Semua Status</option>
          <option value="pending">Pending</option>
          <option value="matched">Matched</option>
          <option value="not-matched">Not Matched</option>
        </select>

        <select
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-base focus:border-transparent"
          value={filters.country || ''}
          onChange={(e) => onFilterChange({ ...filters, country: e.target.value })}
        >
          <option value="">Semua Negara</option>
          <option value="Jepang">🇯🇵 Jepang</option>
          <option value="Korea Selatan">🇰🇷 Korea Selatan</option>
        </select>
      </div>
    </div>
  );
}
