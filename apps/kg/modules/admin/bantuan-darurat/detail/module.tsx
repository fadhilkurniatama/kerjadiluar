'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  useEmergencyReportDetail,
  useUpdateReportStatus,
} from '@/hooks/admin/bantuan-darurat';
import { ReportDetail } from './components/report-detail';

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="animate-pulse bg-gray-200 h-32 rounded-lg" />
      <div className="animate-pulse bg-gray-200 h-48 rounded-lg" />
      <div className="animate-pulse bg-gray-200 h-64 rounded-lg" />
    </div>
  );
}

interface Props {
  id: string;
}

export function BantuanDaruratDetailModule({ id }: Props) {
  const router = useRouter();

  // Queries
  const { data: report, isLoading, error } = useEmergencyReportDetail(id);

  // Mutations
  const updateStatus = useUpdateReportStatus();

  const handleBack = () => {
    router.push('/admin/bantuan-darurat');
  };

  const handleUpdateStatus = (
    status: 'reported' | 'in-progress' | 'resolved',
    handlingNotes?: string
  ) => {
    updateStatus.mutate({ id, status, handlingNotes });
  };

  if (error) {
    return (
      <div className="space-y-6">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Laporan</span>
        </button>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800">
            Laporan tidak ditemukan atau terjadi kesalahan saat memuat data.
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Laporan</span>
        </button>

        <DetailSkeleton />
      </div>
    );
  }

  if (!report) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <button
        onClick={handleBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Daftar Laporan</span>
      </button>

      {/* Report Detail */}
      <ReportDetail
        report={report}
        onUpdateStatus={handleUpdateStatus}
        isLoading={updateStatus.isPending}
      />
    </div>
  );
}
