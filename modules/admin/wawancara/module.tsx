'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useWawancara, useCreateWawancara } from '@/hooks/admin/wawancara/hook';
import {
  TWawancaraFilters,
  TWawancaraForm,
} from '@/hooks/admin/wawancara/type.d';
import WawancaraFilters from './components/wawancara-filters';
import WawancaraTable from './components/wawancara-table';
import WawancaraForm from './components/wawancara-form';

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

export default function WawancaraModule() {
  const [filters, setFilters] = useState<TWawancaraFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useWawancara(debouncedFilters);
  const createMutation = useCreateWawancara();

  const handleSubmit = (formData: TWawancaraForm) => {
    createMutation.mutate(formData, {
      onSuccess: () => setFormOpen(false),
    });
  };

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data wawancara.</p>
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
          <h1 className="text-2xl font-bold text-gray-900">Kelola Wawancara</h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} wawancara
          </p>
        </div>
        <button
          onClick={() => setFormOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" />
          Jadwalkan Wawancara
        </button>
      </div>

      <WawancaraFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <WawancaraTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) =>
            setFilters((f) => ({ ...f, limit, page: 1 }))
          }
        />
      )}

      <WawancaraForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        isLoading={createMutation.isLoading}
      />
    </div>
  );
}
