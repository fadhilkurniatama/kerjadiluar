'use client';

import { TPipelineStage } from '../../../hooks/dashboard/type.d';

export default function PipelineFunnel({ stages }: { stages: TPipelineStage[] }) {
  const maxCount = Math.max(...stages.map((s) => s.count));

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Pipeline Peserta</h2>
      <div className="flex flex-col gap-2">
        {stages.map((stage) => {
          const widthPercent = Math.max((stage.count / maxCount) * 100, 5);
          return (
            <div key={stage.step} className="flex items-center gap-3">
              <span className="w-44 shrink-0 text-sm text-gray-600 truncate">
                {stage.label}
              </span>
              <div className="flex-1">
                <div
                  className="flex items-center justify-end rounded-r-md px-3 py-1.5 text-sm font-medium text-white transition-all"
                  style={{
                    width: `${widthPercent}%`,
                    backgroundColor: stage.color,
                    minWidth: '40px',
                  }}
                >
                  {stage.count}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
