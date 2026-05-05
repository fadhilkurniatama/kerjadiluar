'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, Trash2 } from 'lucide-react';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import {
  useLamaranDetail,
  useUpdateLamaranStatus,
  useDeleteLamaran,
  TLamaranUpdateStatus,
} from '@/hooks/admin/lamaran';
import { LamaranInfo } from './components/lamaran-info';
import { LamaranActions } from './components/lamaran-actions';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { useState } from 'react';

interface LamaranDetailModuleProps {
  id: string;
}

export default function LamaranDetailModule({ id }: LamaranDetailModuleProps) {
  const router = useRouter();
  const { data, isLoading, error } = useLamaranDetail(id);
  const updateMutation = useUpdateLamaranStatus();
  const deleteMutation = useDeleteLamaran();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleUpdateStatus = async (statusData: TLamaranUpdateStatus) => {
    try {
      await updateMutation.mutateAsync({ id, data: statusData });
      toast.success('Status lamaran berhasil diperbarui!', {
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
      console.error('Error updating status:', error);
      toast.error('Gagal memperbarui status. Silakan coba lagi.', {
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

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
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
      router.push('/admin/lamaran');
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
      setShowDeleteConfirm(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-64 bg-gray-200 rounded"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Terjadi kesalahan saat memuat detail lamaran. Silakan coba lagi.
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
          <Link href="/admin/lamaran" className="hover:text-red-600">Lamaran</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Detail Lamaran</span>
        </div>
      </div>

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Detail Lamaran</h1>
          <p className="text-gray-600 mt-1">
            {data.participantName} - {data.lowonganTitle}
          </p>
        </div>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="flex items-center gap-2 px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Hapus
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LamaranInfo data={data} />
        </div>
        <div>
          <LamaranActions
            data={data}
            onUpdateStatus={handleUpdateStatus}
            isLoading={updateMutation.isLoading}
          />
        </div>
      </div>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Yakin ingin menghapus?"
        message="Lamaran yang dihapus tidak dapat dikembalikan. Apakah Anda yakin ingin melanjutkan?"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
        variant="danger"
      />
    </div>
  );
}
