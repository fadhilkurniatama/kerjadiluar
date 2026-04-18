'use client';

import { Plane } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useKontrakInfo, useChecklistKepulangan, useExitInterviewQuestions } from '@/hooks/repatriasi-user/hook';
import KontrakCountdown from './components/kontrak-countdown';
import KepulanganChecklist from './components/kepulangan-checklist';
import ExitInterviewForm from './components/exit-interview-form';
import PipelineGateCard from '@/components/atoms/pipeline-gate-card';

export default function RepatirasUserModule() {
  const { data: kontrak, isLoading: l1 } = useKontrakInfo();
  const { data: checklist, isLoading: l2 } = useChecklistKepulangan();
  const { data: session } = useSession();
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;

  if (currentStep < 14) {
    return <PipelineGateCard requiredStep={14} currentStep={currentStep} />;
  }
  const { data: questions, isLoading: l3 } = useExitInterviewQuestions();
  const isLoading = l1 || l2 || l3;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
          <Plane className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Repatriasi</h1>
          <p className="text-sm text-gray-500">Persiapan kepulangan dan program alumni</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-40 rounded-xl bg-gray-200" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="h-64 rounded-xl bg-gray-200" />
            <div className="h-64 rounded-xl bg-gray-200" />
          </div>
        </div>
      ) : (
        <>
          {kontrak && <KontrakCountdown info={kontrak} />}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {checklist && <KepulanganChecklist items={checklist} />}
            {questions && <ExitInterviewForm questions={questions} />}
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-blue-900">Bergabung dengan Komunitas Alumni</p>
              <p className="mt-0.5 text-sm text-blue-700">Tetap terhubung dengan sesama alumni Kerjadiluar.</p>
            </div>
            <a href="/komunitas" className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Bergabung
            </a>
          </div>
        </>
      )}
    </div>
  );
}
