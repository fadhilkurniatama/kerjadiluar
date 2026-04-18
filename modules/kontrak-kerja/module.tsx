'use client';

import { Briefcase, AlertTriangle } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useKontrakKerja } from '@/hooks/kontrak-kerja/hook';
import KontrakKerjaInfo from './components/kontrak-kerja-info';
import PipelineGateCard from '@/components/atoms/pipeline-gate-card';

export default function KontrakKerjaModule() {
  const { data, isLoading, isError, refetch } = useKontrakKerja();
  const { data: session } = useSession();
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;

  if (currentStep < 10) {
    return <PipelineGateCard requiredStep={10} currentStep={currentStep} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
          <Briefcase className="h-5 w-5 text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kontrak Kerja</h1>
          <p className="text-sm text-gray-500">Kontrak Anda dengan perusahaan tujuan — pipeline step 10</p>
        </div>
      </div>

      {isLoading && (
        <div className="h-80 animate-pulse rounded-xl bg-gray-200" />
      )}

      {isError && (
        <div className="flex flex-col items-center py-16">
          <p className="text-gray-500">Gagal memuat kontrak kerja.</p>
          <button onClick={() => refetch()} className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white">Coba Lagi</button>
        </div>
      )}

      {data && (
        <>
          <KontrakKerjaInfo kontrak={data} />
          <div className="flex items-start gap-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-yellow-600 mt-0.5" />
            <p className="text-sm text-yellow-800">
              <strong>Penting:</strong> Simpan dokumen kontrak ini sebagai bukti resmi hubungan kerja Anda. Kontrak ini adalah dokumen legal yang mengikat kedua belah pihak.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
