'use client';

import { TWawancaraFilters } from '@/hooks/admin/wawancara/type.d';

type Props = {
  filters: TWawancaraFilters;
  onFilterChange: (filters: TWawancaraFilters) => void;
};

export default function WawancaraFilters({ filters, onFilterChange }: Props) {
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleSelect = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value || undefined, page: 1 });
  };

  const handleReset = () => {
    onFilterChange({ page: 1, limit: filters.limit });
  };

  const hasActiveFilters =
    filters.search || filters.status || filters.type || filters.result;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari peserta, perusahaan, posisi..."
        value={filters.search || ''}
        onChange={handleSearch}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 w-64"
      />

      <select
        value={filters.status || ''}
        onChange={(e) => handleSelect('status', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Status</option>
        <option value="scheduled">Dijadwalkan</option>
        <option value="completed">Selesai</option>
        <option value="cancelled">Dibatalkan</option>
      </select>

      <select
        value={filters.type || ''}
        onChange={(e) => handleSelect('type', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Tipe</option>
        <option value="online">Online</option>
        <option value="offline">Offline</option>
      </select>

      <select
        value={filters.result || ''}
        onChange={(e) => handleSelect('result', e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
      >
        <option value="">Semua Hasil</option>
        <option value="passed">Lulus</option>
        <option value="failed">Tidak Lulus</option>
        <option value="pending">Pending</option>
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
