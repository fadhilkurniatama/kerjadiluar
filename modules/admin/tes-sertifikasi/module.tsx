'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import {
  useTes,
  useCreateTes,
  useUpdateTes,
  useDeleteTes,
} from '@/hooks/admin/tes-sertifikasi/hook';
import {
  TTes,
  TTesFilters,
  TTesForm,
} from '@/hooks/admin/tes-sertifikasi/type.d';
import TesFilters from './components/tes-filters';
import TesTable from './components/tes-table';
import TesForm from './components/tes-form';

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

export default function TesSertifikasiModule() {
  const [filters, setFilters] = useState<TTesFilters>({ page: 1, limit: 10 });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [formOpen, setFormOpen] = useState(false);
  const [editData, setEditData] = useState<TTes | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useTes(debouncedFilters);
  const createMutation = useCreateTes();
  const updateMutation = useUpdateTes();
  const deleteMutation = useDeleteTes();

  const handleSubmit = (formData: TTesForm) => {
    if (editData) {
      updateMutation.mutate(
        { id: editData.id, data: formData },
        {
          onSuccess: () => {
            setFormOpen(false);
            setEditData(null);
          },
        }
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => setFormOpen(false),
      });
    }
  };

  const handleEdit = (tes: TTes) => {
    setEditData(tes);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Hapus tes ini?')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data tes.</p>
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
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Tes & Sertifikasi
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} tes terdaftar
          </p>
        </div>
        <button
          onClick={() => {
            setEditData(null);
            setFormOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Tes
        </button>
      </div>

      <TesFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <TesTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) =>
            setFilters((f) => ({ ...f, limit, page: 1 }))
          }
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      <TesForm
        open={formOpen}
        editData={editData}
        onClose={() => {
          setFormOpen(false);
          setEditData(null);
        }}
        onSubmit={handleSubmit}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />
    </div>
  );
}
