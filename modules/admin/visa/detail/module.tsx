'use client';

import { useVisaApplicationDetail } from '@/hooks/admin/visa';
import VisaApplicationInfo from './components/visa-application-info';
import VisaTimeline from './components/visa-timeline';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/admin/visa" className="hover:text-red-600">Visa</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Detail Pengajuan</span>
        </div>
      </div>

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
