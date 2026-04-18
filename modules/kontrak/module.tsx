'use client';

import { FileText } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useKontrakProgram } from '@/hooks/kontrak/hook';
import KontrakStatusTimeline from './components/kontrak-status-timeline';
import KontrakDetailCard from './components/kontrak-detail-card';
import PipelineGateCard from '@/components/atoms/pipeline-gate-card';

export default function KontrakModule() {
  const { data, isLoading, isError, refetch } = useKontrakProgram();
  const { data: session } = useSession();
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;

  if (currentStep < 8) {
    return <PipelineGateCard requiredStep={8} currentStep={currentStep} />;
  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
          <FileText className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kontrak Program</h1>
          <p className="text-sm text-gray-500">Kontrak Anda dengan Kerjadiluar — pipeline step 7</p>
        </div>
      </div>

      {isLoading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-24 rounded-xl bg-gray-200" />
          <div className="h-64 rounded-xl bg-gray-200" />
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center py-16">
          <p className="text-gray-500">Gagal memuat kontrak.</p>
          <button onClick={() => refetch()} className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white">Coba Lagi</button>
        </div>
      )}

      {data && (
        <>
          <KontrakStatusTimeline status={data.status} />
          <KontrakDetailCard kontrak={data} />
        </>
      )}
    </div>
  );
}
