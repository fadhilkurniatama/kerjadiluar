'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import {
  useLowongan,
  useCreateLowongan,
  useUpdateLowongan,
  useDeleteLowongan,
  TLowongan,
  TLowonganFilters,
  TLowonganForm,
} from '@/hooks/admin/lowongan';
import { LowonganFilters } from './components/lowongan-filters';
import { LowonganTable, LowonganTableSkeleton } from './components/lowongan-table';
import { LowonganForm } from './components/lowongan-form';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

export default function LowonganModule() {
  const [filters, setFilters] = useState<TLowonganFilters>({ page: 1, limit: 10 });
  const [showForm, setShowForm] = useState(false);
  const [editingLowongan, setEditingLowongan] = useState<TLowongan | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; id: string | null }>({
    show: false,
    id: null,
  });

  const { data, isLoading, error } = useLowongan(filters);
  const createMutation = useCreateLowongan();
  const updateMutation = useUpdateLowongan();
  const deleteMutation = useDeleteLowongan();

  const handleFilterChange = (newFilters: TLowonganFilters) => {
    setFilters({ ...newFilters, limit: filters.limit });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  const handleCreate = () => {
    setEditingLowongan(null);
    setShowForm(true);
  };

  const handleEdit = (lowongan: TLowongan) => {
    setEditingLowongan(lowongan);
    setShowForm(true);
  };

  const handleSubmit = async (formData: TLowonganForm) => {
    try {
      if (editingLowongan) {
        await updateMutation.mutateAsync({ id: editingLowongan.id, data: formData });
        toast.success('Lowongan berhasil diperbarui!', {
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
      } else {
        await createMutation.mutateAsync(formData);
        toast.success('Lowongan berhasil ditambahkan!', {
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
      }
      setShowForm(false);
      setEditingLowongan(null);
    } catch (error) {
      console.error('Error saving lowongan:', error);
      toast.error('Gagal menyimpan lowongan. Silakan coba lagi.', {
        duration: 3000,
        position: 'top-right',
        style: {
          background: '#EF4444',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
        },
      });
    }
  };

  const handleDelete = async (id: string) => {
    setDeleteConfirm({ show: true, id });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm.id) return;

    try {
      await deleteMutation.mutateAsync(deleteConfirm.id);
      toast.success('Lowongan berhasil dihapus!', {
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
      console.error('Error deleting lowongan:', error);
      toast.error('Gagal menghapus lowongan. Silakan coba lagi.', {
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

  const handleCancel = () => {
    setShowForm(false);
    setEditingLowongan(null);
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Terjadi kesalahan saat memuat data lowongan. Silakan coba lagi.
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster />
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Lowongan</h1>
          <p className="text-gray-600 mt-1">
            Kelola lowongan kerja Jepang & Korea Selatan
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Tambah Lowongan
        </button>
      </div>

      {/* Filters */}
      <LowonganFilters filters={filters} onFilterChange={handleFilterChange} />

      {/* Table */}
      {isLoading ? (
        <LowonganTableSkeleton />
      ) : data ? (
        <LowonganTable
          data={data.data}
          total={data.total}
          page={data.page}
          limit={data.limit}
          totalPages={data.totalPages}
          onPageChange={handlePageChange}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : null}

      {/* Form Modal */}
      {showForm && (
        <LowonganForm
          mode={editingLowongan ? 'edit' : 'create'}
          initialData={editingLowongan || undefined}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={createMutation.isLoading || updateMutation.isLoading}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="Yakin ingin menghapus?"
        message="Lowongan yang dihapus tidak dapat dikembalikan. Apakah Anda yakin ingin melanjutkan?"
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
