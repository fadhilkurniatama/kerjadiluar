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
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cari Lowongan
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari lowongan atau perusahaan..."
              value={filters.search || ''}
              onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={filters.status || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, status: e.target.value as any || undefined })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="matched">Matched</option>
            <option value="not-matched">Not Matched</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Negara</label>
          <select
            value={filters.country || ''}
            onChange={(e) => onFilterChange({ ...filters, country: e.target.value || undefined })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Semua Negara</option>
            <option value="Jepang">🇯🇵 Jepang</option>
            <option value="Korea Selatan">🇰🇷 Korea Selatan</option>
          </select>
        </div>
      </div>
    </div>
  );
}
