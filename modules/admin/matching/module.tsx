'use client';

import { useState, useEffect } from 'react';
import { useMatchings } from '@/hooks/admin/matching/hook';
import { TMatchingFilters } from '@/hooks/admin/matching/type.d';
import MatchingFilters from './components/matching-filters';
import MatchingTable from './components/matching-table';

function ListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 w-36 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function MatchingModule() {
  const [filters, setFilters] = useState<TMatchingFilters>({ page: 1, limit: 10 });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useMatchings(debouncedFilters);

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data matching.</p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Matching & CV</h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} hasil matching
          </p>
        </div>
      </div>

      <MatchingFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <MatchingTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) => setFilters((f) => ({ ...f, limit, page: 1 }))}
        />
      )}
    </div>
  );
}
