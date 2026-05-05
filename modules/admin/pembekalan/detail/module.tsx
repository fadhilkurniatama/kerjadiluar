'use client';

import { usePembekalanDetail } from '@/hooks/admin/pembekalan/hook';
import PembekalanInfo from './components/pembekalan-info';
import PembekalanProgress from './components/pembekalan-progress';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, ArrowLeft } from 'lucide-react';

function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-48 rounded-xl bg-gray-200" />
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function PembekalanDetailModule({ id }: { id: string }) {
  const router = useRouter();
  const {
    data: pembekalan,
    isLoading,
    isError,
    refetch,
  } = usePembekalanDetail(id);

  if (isLoading) return <DetailSkeleton />;

  if (isError || !pembekalan) {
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
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/admin/pembekalan" className="hover:text-red-600">
            Pembekalan
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">{pembekalan.title}</span>
        </div>
      </div>

      <PembekalanInfo pembekalan={pembekalan} />

      <PembekalanProgress participants={pembekalan.participants} />
    </div>
  );
}
