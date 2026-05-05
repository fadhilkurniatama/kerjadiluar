'use client';

import { useState } from 'react';
import {
  useWawancaraDetail,
  useUpdateResult,
  useCancelWawancara,
} from '@/hooks/admin/wawancara/hook';
import WawancaraInfo from './components/wawancara-info';
import WawancaraResultModal from '../components/wawancara-result-modal';
import WawancaraCancelModal from '../components/wawancara-cancel-modal';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, ClipboardCheck, XCircle } from 'lucide-react';

function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-48 rounded-lg bg-gray-200" />
      <div className="h-64 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function WawancaraDetailModule({ id }: { id: string }) {
  const router = useRouter();
  const {
    data: wawancara,
    isLoading,
    isError,
    refetch,
  } = useWawancaraDetail(id);
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const updateResultMutation = useUpdateResult();
  const cancelMutation = useCancelWawancara();

  if (isLoading) return <DetailSkeleton />;

  if (isError || !wawancara) {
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

  const handleUpdateResult = (result: 'passed' | 'failed', notes: string) => {
    updateResultMutation.mutate(
      { id, result, notes },
      {
        onSuccess: () => {
          setResultModalOpen(false);
          refetch();
        },
      }
    );
  };

  const handleCancel = (reason: string) => {
    cancelMutation.mutate(
      { id, reason },
      {
        onSuccess: () => {
          setCancelModalOpen(false);
          refetch();
        },
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/admin/wawancara" className="hover:text-red-600">
            Wawancara
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">
            {wawancara.company} — {wawancara.participantName}
          </span>
        </div>
      </div>

      <WawancaraInfo wawancara={wawancara} />

      {wawancara.status === 'scheduled' && (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setResultModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            <ClipboardCheck className="h-4 w-4" />
            Update Hasil
          </button>
          <button
            onClick={() => setCancelModalOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <XCircle className="h-4 w-4" />
            Batalkan Wawancara
          </button>
        </div>
      )}

      <WawancaraResultModal
        open={resultModalOpen}
        wawancaraId={id}
        participantName={wawancara.participantName}
        onClose={() => setResultModalOpen(false)}
        onSubmit={handleUpdateResult}
        isLoading={updateResultMutation.isLoading}
      />

      <WawancaraCancelModal
        open={cancelModalOpen}
        participantName={wawancara.participantName}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={handleCancel}
        isLoading={cancelMutation.isLoading}
      />
    </div>
  );
}
