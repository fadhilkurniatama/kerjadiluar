'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  usePembekalan,
  useCreatePembekalan,
  useUpdatePembekalan,
  useDeletePembekalan,
} from '@/hooks/admin/pembekalan/hook';
import { TPembekalanForm, TPembekalan } from '@/hooks/admin/pembekalan/type.d';
import PembekalanTable from './components/pembekalan-table';
import PembekalanForm from './components/pembekalan-form';
import DeleteConfirmationModal from './components/delete-confirmation-modal';

function ListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

const PembekalanModule = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingPembekalan, setEditingPembekalan] =
    useState<TPembekalan | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    id: string;
    title: string;
  }>({
    isOpen: false,
    id: '',
    title: '',
  });

  const { data, isLoading, isError, refetch } = usePembekalan();
  const createMutation = useCreatePembekalan();
  const updateMutation = useUpdatePembekalan();
  const deleteMutation = useDeletePembekalan();

  const handleCreate = () => {
    setEditingPembekalan(null);
    setShowForm(true);
  };

  const handleEdit = (pembekalan: TPembekalan) => {
    setEditingPembekalan(pembekalan);
    setShowForm(true);
  };

  const handleSubmit = async (formData: TPembekalanForm) => {
    try {
      if (editingPembekalan) {
        await updateMutation.mutateAsync({
          id: editingPembekalan.id,
          data: formData,
        });
        alert('Pembekalan berhasil diupdate!');
      } else {
        await createMutation.mutateAsync(formData);
        alert('Pembekalan berhasil ditambahkan!');
      }
      setShowForm(false);
      setEditingPembekalan(null);
    } catch (error) {
      console.error('Error saving pembekalan:', error);
      alert('Gagal menyimpan pembekalan. Silakan coba lagi.');
    }
  };

  const handleDelete = async (id: string) => {
    const pembekalan = data?.find((p) => p.id === id);
    if (pembekalan) {
      setDeleteModal({
        isOpen: true,
        id,
        title: pembekalan.title,
      });
    }
  };

  const confirmDelete = async () => {
    try {
      await deleteMutation.mutateAsync(deleteModal.id);
      setDeleteModal({ isOpen: false, id: '', title: '' });
      alert('Pembekalan berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting pembekalan:', error);
      alert('Gagal menghapus pembekalan. Silakan coba lagi.');
    }
  };

  const cancelDelete = () => {
    setDeleteModal({ isOpen: false, id: '', title: '' });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPembekalan(null);
  };

  if (isLoading) return <ListSkeleton />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data pembekalan.</p>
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
            Kelola Pembekalan
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.length || 0} pembekalan tersedia
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Pembekalan
        </button>
      </div>

      {data && (
        <PembekalanTable
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
        <PembekalanForm
          pembekalan={editingPembekalan}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={createMutation.isLoading || updateMutation.isLoading}
        />
      )}

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        title={deleteModal.title}
        message="Apakah Anda yakin ingin menghapus pembekalan ini? Semua data terkait akan hilang dan tidak dapat dikembalikan."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default PembekalanModule;
