'use client';

import { PIPELINE_STEPS } from '../../../../types/pipeline';
import { PipelineHistoryEntry } from '../../../../types/pipeline';

type Props = {
  currentStep: number;
  history: PipelineHistoryEntry[];
};

export default function ProgressTimeline({ currentStep, history }: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Progress Pipeline</h3>
      <div className="relative ml-4">
        {PIPELINE_STEPS.map((step, index) => {
          const historyEntry = history.find((h) => h.step === step.step);
          const isCompleted = step.step < currentStep;
          const isCurrent = step.step === currentStep;
          const isPending = step.step > currentStep;
          const isLast = index === PIPELINE_STEPS.length - 1;

          return (
            <div key={step.step} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <div
                  className={`absolute left-[11px] top-6 h-full w-0.5 ${
                    isCompleted ? 'bg-green-400' : isCurrent ? 'bg-blue-400' : 'border-l-2 border-dashed border-gray-300'
                  }`}
                  style={{ height: 'calc(100% - 12px)' }}
                />
              )}

              <div className="relative z-10 shrink-0">
                {isCompleted && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white">
                    <span className="text-xs">✓</span>
                  </div>
                )}
                {isCurrent && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 animate-pulse">
                    <div className="h-2.5 w-2.5 rounded-full bg-white" />
                  </div>
                )}
                {isPending && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-dashed border-gray-300 bg-white">
                    <span className="text-xs text-gray-400">{step.step}</span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                {historyEntry?.enteredAt && (
                  <p className="text-xs text-gray-400">
                    {new Date(historyEntry.enteredAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {historyEntry.exitedAt && (
                      <> — {new Date(historyEntry.exitedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</>
                    )}
                  </p>
                )}
                {historyEntry?.exitReason && (
                  <p className="text-xs text-gray-500 italic">{historyEntry.exitReason}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
