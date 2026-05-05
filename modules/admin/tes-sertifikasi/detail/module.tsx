'use client';

import { useTesDetail } from '@/hooks/admin/tes-sertifikasi/hook';
import TesInfo from './components/tes-info';
import TesResults from './components/tes-results';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, ArrowLeft } from 'lucide-react';

function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-48 rounded-xl bg-gray-200" />
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-xl bg-gray-200" />
        ))}
      </div>
      <div className="h-64 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function TesSertifikasiDetailModule({ id }: { id: string }) {
  const router = useRouter();
  const { data: tes, isLoading, isError, refetch } = useTesDetail(id);

  if (isLoading) return <DetailSkeleton />;

  if (isError || !tes) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data tes.</p>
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
          <Link href="/admin/tes-sertifikasi" className="hover:text-red-600">
            Tes & Sertifikasi
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">{tes.name}</span>
        </div>
      </div>

      <TesInfo tes={tes} />
      <TesResults
        tesId={tes.id}
        passingScore={tes.passingScore}
        results={tes.results}
      />
    </div>
  );
}
