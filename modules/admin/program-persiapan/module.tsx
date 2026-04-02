'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import {
  useProgram,
  useCreateProgram,
  useUpdateProgram,
  useDeleteProgram,
} from '@/hooks/admin/program-persiapan/hook';
import {
  TProgramFilters,
  TProgramForm,
  TProgramPersiapan,
} from '@/hooks/admin/program-persiapan/type.d';
import ProgramFilters from './components/program-filters';
import ProgramTable from './components/program-table';
import ProgramForm from './components/program-form';

function ListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="flex gap-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-36 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

const ProgramPersiapanModule = () => {
  const [filters, setFilters] = useState<TProgramFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);
  const [editingProgram, setEditingProgram] =
    useState<TProgramPersiapan | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useProgram(debouncedFilters);
  const createMutation = useCreateProgram();
  const updateMutation = useUpdateProgram();
  const deleteMutation = useDeleteProgram();

  const handleCreate = () => {
    setEditingProgram(null);
    setShowForm(true);
  };

  const handleEdit = (program: TProgramPersiapan) => {
    setEditingProgram(program);
    setShowForm(true);
  };

  const handleSubmit = async (formData: TProgramForm) => {
    try {
      if (editingProgram) {
        await updateMutation.mutateAsync({
          id: editingProgram.id,
          data: formData,
        });
        alert('Program berhasil diupdate!');
      } else {
        await createMutation.mutateAsync(formData);
        alert('Program berhasil ditambahkan!');
      }
      setShowForm(false);
      setEditingProgram(null);
    } catch (error) {
      console.error('Error saving program:', error);
      alert('Gagal menyimpan program. Silakan coba lagi.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      alert('Program berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting program:', error);
      alert('Gagal menghapus program. Silakan coba lagi.');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProgram(null);
  };

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data program persiapan.</p>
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
            Kelola Program Persiapan
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} program
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Program
        </button>
      </div>

      <ProgramFilters filters={filters} onFilterChange={setFilters} />

      {data && (
        <ProgramTable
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
        <ProgramForm
          program={editingProgram}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      )}
    </div>
  );
};

export default ProgramPersiapanModule;
