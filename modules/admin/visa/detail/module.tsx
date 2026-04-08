'use client';

import { useVisaApplicationDetail } from '@/hooks/admin/visa';
import VisaApplicationInfo from './components/visa-application-info';
import VisaTimeline from './components/visa-timeline';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface VisaDetailModuleProps {
  id: string;
}

export default function VisaDetailModule({ id }: VisaDetailModuleProps) {
  const router = useRouter();
  const { data: application, isLoading } = useVisaApplicationDetail(id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 bg-gray-200 rounded w-1/4 animate-pulse"></div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-6 bg-gray-100 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-500">Pengajuan visa tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Kembali
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VisaApplicationInfo application={application} />
        </div>
        <div>
          <VisaTimeline application={application} />
        </div>
      </div>
    </div>
  );
}
