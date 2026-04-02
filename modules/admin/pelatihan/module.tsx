'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import {
  usePelatihan,
  useCreatePelatihan,
  useUpdatePelatihan,
  useDeletePelatihan,
} from '@/hooks/admin/pelatihan/hook';
import {
  TPelatihanFilters,
  TPelatihanForm,
  TPelatihan,
} from '@/hooks/admin/pelatihan/type.d';
import PelatihanFilters from './components/pelatihan-filters';
import PelatihanTable from './components/pelatihan-table';
import PelatihanForm from './components/pelatihan-form';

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

const PelatihanModule = () => {
  const [filters, setFilters] = useState<TPelatihanFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);
  const [editingPelatihan, setEditingPelatihan] = useState<TPelatihan | null>(
    null
  );

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = usePelatihan(debouncedFilters);
  const createMutation = useCreatePelatihan();
  const updateMutation = useUpdatePelatihan();
  const deleteMutation = useDeletePelatihan();

  const handleCreate = () => {
    setEditingPelatihan(null);
    setShowForm(true);
  };

  const handleEdit = (pelatihan: TPelatihan) => {
    setEditingPelatihan(pelatihan);
    setShowForm(true);
  };

  const handleSubmit = async (formData: TPelatihanForm) => {
    try {
      if (editingPelatihan) {
        await updateMutation.mutateAsync({
          id: editingPelatihan.id,
          data: formData,
        });
        alert('Pelatihan berhasil diupdate!');
      } else {
        await createMutation.mutateAsync(formData);
        alert('Pelatihan berhasil ditambahkan!');
      }
      setShowForm(false);
      setEditingPelatihan(null);
    } catch (error) {
      console.error('Error saving pelatihan:', error);
      alert('Gagal menyimpan pelatihan. Silakan coba lagi.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      alert('Pelatihan berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting pelatihan:', error);
      alert('Gagal menghapus pelatihan. Silakan coba lagi.');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPelatihan(null);
  };

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data pelatihan.</p>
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
          <h1 className="text-2xl font-bold text-gray-900">Kelola Pelatihan</h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} pelatihan
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Pelatihan
        </button>
      </div>

      <PelatihanFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <PelatihanTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) =>
            setFilters((f) => ({ ...f, limit, page: 1 }))
          }
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
        <PelatihanForm
          pelatihan={editingPelatihan}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      )}
    </div>
  );
};

export default PelatihanModule;
