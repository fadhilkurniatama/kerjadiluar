'use client';

import React, { useState, useEffect } from 'react';
import { useParticipants } from '@/hooks/admin/peserta/hook';
import { TParticipantFilters } from '@/hooks/admin/peserta/type.d';
import ParticipantFilters from './components/participant-filters';
import ParticipantTable from './components/participant-table';

function ListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="flex gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 w-36 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

const PesertaModule = () => {
  const [filters, setFilters] = useState<TParticipantFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useParticipants(debouncedFilters);

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data peserta.</p>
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
          <h1 className="text-2xl font-bold text-gray-900">Kelola Peserta</h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} peserta terdaftar
          </p>
        </div>
      </div>

      <ParticipantFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <ParticipantTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) => setFilters((f) => ({ ...f, limit, page: 1 }))}
        />
      )}
    </div>
  );
};

export default PesertaModule;
