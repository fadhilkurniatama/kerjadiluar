'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import { useRekrutmenDetail, useDeleteRekrutmen } from '@/hooks/admin/rekrutmen';
import { RekrutmenInfo } from './components/rekrutmen-info';
import { RekrutmenPositions } from './components/rekrutmen-positions';
import { RekrutmenParticipants } from './components/rekrutmen-participants';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

type RekrutmenDetailModuleProps = {
  id: string;
};

export default function RekrutmenDetailModule({ id }: RekrutmenDetailModuleProps) {
  const router = useRouter();
  const { data: rekrutmen, isLoading, error } = useRekrutmenDetail(id);
  const deleteMutation = useDeleteRekrutmen();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleEdit = () => {
    router.push('/admin/rekrutmen');
  };

  const handleDelete = async () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Perusahaan mitra berhasil dihapus!', {
        duration: 2000,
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
      setTimeout(() => {
        router.push('/admin/rekrutmen');
      }, 500);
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
      setShowDeleteConfirm(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <div className="h-6 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 bg-gray-200 rounded"></div>
              <div className="h-20 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !rekrutmen) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Perusahaan mitra tidak ditemukan atau terjadi kesalahan.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Toaster />
      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/admin/rekrutmen" className="hover:text-red-600">Rekrutmen</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Detail Perusahaan Mitra</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Detail Perusahaan Mitra</h1>
          <p className="text-gray-600 mt-1">Informasi lengkap perusahaan dan posisi</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteMutation.isLoading}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            {deleteMutation.isLoading ? 'Menghapus...' : 'Hapus'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <RekrutmenInfo rekrutmen={rekrutmen} />
        <RekrutmenPositions positions={rekrutmen.positions} />
        <RekrutmenParticipants participants={rekrutmen.assignedParticipants} />
      </div>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Yakin ingin menghapus?"
        message="Perusahaan mitra yang dihapus tidak dapat dikembalikan. Apakah Anda yakin ingin melanjutkan?"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
        variant="danger"
      />
    </div>
  );
}
