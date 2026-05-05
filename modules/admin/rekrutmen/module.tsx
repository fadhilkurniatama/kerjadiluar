'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import {
  useRekrutmen,
  useCreateRekrutmen,
  useUpdateRekrutmen,
  useDeleteRekrutmen,
  TRekrutmen,
  TRekrutmenFilters,
  TRekrutmenForm,
} from '@/hooks/admin/rekrutmen';
import { RekrutmenFilters } from './components/rekrutmen-filters';
import { RekrutmenTable, RekrutmenTableSkeleton } from './components/rekrutmen-table';
import { RekrutmenForm } from './components/rekrutmen-form';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

export default function RekrutmenModule() {
  const [filters, setFilters] = useState<TRekrutmenFilters>({ page: 1, limit: 10 });
  const [showForm, setShowForm] = useState(false);
  const [editingRekrutmen, setEditingRekrutmen] = useState<TRekrutmen | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; id: string | null }>({
    show: false,
    id: null,
  });

  const { data, isLoading, error } = useRekrutmen(filters);
  const createMutation = useCreateRekrutmen();
  const updateMutation = useUpdateRekrutmen();
  const deleteMutation = useDeleteRekrutmen();

  const handleFilterChange = (newFilters: TRekrutmenFilters) => {
    setFilters({ ...newFilters, limit: filters.limit });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  const handleCreate = () => {
    setEditingRekrutmen(null);
    setShowForm(true);
  };

  const handleEdit = (rekrutmen: TRekrutmen) => {
    setEditingRekrutmen(rekrutmen);
    setShowForm(true);
  };

  const handleSubmit = async (formData: TRekrutmenForm) => {
    try {
      if (editingRekrutmen) {
        await updateMutation.mutateAsync({ id: editingRekrutmen.id, data: formData });
        toast.success('Perusahaan mitra berhasil diperbarui!', {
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
        toast.success('Perusahaan mitra berhasil ditambahkan!', {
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
      setEditingRekrutmen(null);
    } catch (error) {
      console.error('Error saving rekrutmen:', error);
      toast.error('Gagal menyimpan perusahaan mitra. Silakan coba lagi.', {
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
      toast.success('Perusahaan mitra berhasil dihapus!', {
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
      console.error('Error deleting rekrutmen:', error);
      toast.error('Gagal menghapus perusahaan mitra. Silakan coba lagi.', {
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
    setEditingRekrutmen(null);
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Terjadi kesalahan saat memuat data perusahaan mitra. Silakan coba lagi.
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
          <h1 className="text-2xl font-bold text-gray-900">Kelola Rekrutmen Mitra</h1>
          <p className="text-gray-600 mt-1">
            Kelola perusahaan mitra rekrutmen Jepang & Korea Selatan
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Tambah Perusahaan
        </button>
      </div>

      {/* Filters */}
      <RekrutmenFilters filters={filters} onFilterChange={handleFilterChange} />

      {/* Table */}
      {isLoading ? (
        <RekrutmenTableSkeleton />
      ) : data ? (
        <RekrutmenTable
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
        <RekrutmenForm
          mode={editingRekrutmen ? 'edit' : 'create'}
          initialData={editingRekrutmen || undefined}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={createMutation.isLoading || updateMutation.isLoading}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="Yakin ingin menghapus?"
        message="Perusahaan mitra yang dihapus tidak dapat dikembalikan. Apakah Anda yakin ingin melanjutkan?"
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
