'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useLamaran, useDeleteLamaran, TLamaranFilters } from '@/hooks/admin/lamaran';
import { LamaranFilters } from './components/lamaran-filters';
import { LamaranTable, LamaranTableSkeleton } from './components/lamaran-table';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

export default function LamaranModule() {
  const [filters, setFilters] = useState<TLamaranFilters>({ page: 1, limit: 10 });
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; id: string | null }>({
    show: false,
    id: null,
  });

  const { data, isLoading, error } = useLamaran(filters);
  const deleteMutation = useDeleteLamaran();

  const handleFilterChange = (newFilters: TLamaranFilters) => {
    setFilters({ ...newFilters, limit: filters.limit });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  const handleDelete = async (id: string) => {
    setDeleteConfirm({ show: true, id });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm.id) return;

    try {
      await deleteMutation.mutateAsync(deleteConfirm.id);
      toast.success('Lamaran berhasil dihapus!', {
        duration: 3000,
        position: 'top-right',
        style: {
          background: '#10B981',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
        },
        iconTheme: {
          primary: '#fff',
          secondary: '#10B981',
        },
      });
    } catch (error) {
      console.error('Error deleting lamaran:', error);
      toast.error('Gagal menghapus lamaran. Silakan coba lagi.', {
        duration: 3000,
        position: 'top-right',
        style: {
          background: '#EF4444',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
        },
      });
    } finally {
      setDeleteConfirm({ show: false, id: null });
    }
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Terjadi kesalahan saat memuat data lamaran. Silakan coba lagi.
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster />
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Lamaran</h1>
        <p className="text-gray-600 mt-1">
          Kelola dan review lamaran peserta untuk lowongan kerja
        </p>
      </div>

      {/* Filters */}
      <LamaranFilters filters={filters} onFilterChange={handleFilterChange} />

      {/* Table */}
      {isLoading ? (
        <LamaranTableSkeleton />
      ) : data && data.data.length > 0 ? (
        <LamaranTable
          data={data.data}
          total={data.total}
          page={data.page}
          limit={data.limit}
          totalPages={data.totalPages}
          onPageChange={handlePageChange}
          onDelete={handleDelete}
        />
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">Tidak ada lamaran ditemukan</p>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="Yakin ingin menghapus?"
        message="Lamaran yang dihapus tidak dapat dikembalikan. Apakah Anda yakin ingin melanjutkan?"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ show: false, id: null })}
        variant="danger"
      />
    </div>
    </>
  );
}
