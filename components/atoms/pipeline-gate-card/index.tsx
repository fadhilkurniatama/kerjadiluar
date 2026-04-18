import { Lock } from 'lucide-react';
import Link from 'next/link';
import { getStepInfo } from '@/lib/pipeline-gate';

type Props = {
  requiredStep: number;
  currentStep: number;
};

export default function PipelineGateCard({ requiredStep, currentStep }: Props) {
  const activeStepInfo = getStepInfo(currentStep);
  const requiredStepInfo = getStepInfo(requiredStep);

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 py-16 px-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
        <Lock className="h-6 w-6 text-gray-400" />
      </div>
      <div>
        <p className="text-lg font-semibold text-gray-700">Fitur Belum Tersedia</p>
        <p className="mt-1 max-w-sm text-sm text-gray-400">
          Fitur ini tersedia setelah kamu menyelesaikan{' '}
          <span className="font-medium text-gray-600">Tahap {requiredStep}: {requiredStepInfo?.label}</span>.
        </p>
      </div>
      {activeStepInfo && (
        <Link href={activeStepInfo.path}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700">
          Lanjutkan Tahap {currentStep}: {activeStepInfo.label}
        </Link>
      )}
    </div>
  );
}
