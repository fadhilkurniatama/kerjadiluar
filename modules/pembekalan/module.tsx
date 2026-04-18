'use client';

import { GraduationCap } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useModulPembekalan, useChecklist } from '@/hooks/pembekalan/hook';
import ModulProgressCard from './components/modul-progress-card';
import ChecklistKeberangkatan from './components/checklist-keberangkatan';
import PipelineGateCard from '@/components/atoms/pipeline-gate-card';

export default function PembekalanModule() {
  const { data: modul, isLoading: loadingModul } = useModulPembekalan();
  const { data: checklist, isLoading: loadingChecklist } = useChecklist();
  const { data: session } = useSession();
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;

  if (currentStep < 9) {
    return <PipelineGateCard requiredStep={9} currentStep={currentStep} />;
  }

  const overallProgress = modul
    ? Math.round(modul.reduce((sum, m) => sum + m.progress, 0) / modul.length)
    : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
          <GraduationCap className="h-5 w-5 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pembekalan</h1>
          <p className="text-sm text-gray-500">Persiapan sebelum keberangkatan — pipeline step 8</p>
        </div>
      </div>

      {!loadingModul && modul && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">Progress Keseluruhan</span>
            <span className="font-bold text-gray-900">{overallProgress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-gray-200">
            <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-4 text-base font-semibold text-gray-900">Modul Pembekalan</h2>
        {loadingModul ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 animate-pulse">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-44 rounded-xl bg-gray-200" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {modul?.map((m) => <ModulProgressCard key={m.id} modul={m} />)}
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-4 text-base font-semibold text-gray-900">Checklist Keberangkatan</h2>
        {loadingChecklist ? (
          <div className="h-64 animate-pulse rounded-xl bg-gray-200" />
        ) : checklist && (
          <ChecklistKeberangkatan items={checklist} />
        )}
      </div>
    </div>
  );
}
