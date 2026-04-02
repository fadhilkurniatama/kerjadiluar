'use client';

import { Check } from 'lucide-react';
import { TKontrakStatus } from '@/hooks/admin/kontrak/type.d';

const STEPS: { status: TKontrakStatus; label: string; desc: string }[] = [
  { status: 'draft', label: 'Draft', desc: 'Kontrak dibuat' },
  { status: 'in-review', label: 'In Review', desc: 'Sedang ditinjau admin' },
  {
    status: 'pending-signature',
    label: 'Pending Signature',
    desc: 'Menunggu tanda tangan',
  },
  { status: 'active', label: 'Aktif', desc: 'Kontrak berlaku' },
  { status: 'completed', label: 'Selesai', desc: 'Kontrak selesai' },
];

const ORDER: TKontrakStatus[] = [
  'draft',
  'in-review',
  'pending-signature',
  'active',
  'completed',
];

function getStepState(
  stepStatus: TKontrakStatus,
  currentStatus: TKontrakStatus
): 'done' | 'active' | 'pending' {
  if (currentStatus === 'terminated') {
    const currentIdx = ORDER.indexOf('active');
    const stepIdx = ORDER.indexOf(stepStatus);
    if (stepIdx < currentIdx) return 'done';
    return 'pending';
  }
  const currentIdx = ORDER.indexOf(currentStatus);
  const stepIdx = ORDER.indexOf(stepStatus);
  if (stepIdx < currentIdx) return 'done';
  if (stepIdx === currentIdx) return 'active';
  return 'pending';
}

export default function KontrakTimeline({
  status,
}: {
  status: TKontrakStatus;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Status Timeline
      </h2>
      {status === 'terminated' && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
          Kontrak ini telah diterminasi.
        </div>
      )}
      <div className="relative">
        {STEPS.map((step, i) => {
          const state = getStepState(step.status, status);
          return (
            <div key={step.status} className="flex gap-4">
              {/* Line + Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all
                  ${
                    state === 'done'
                      ? 'border-green-500 bg-green-500 text-white'
                      : ''
                  }
                  ${
                    state === 'active'
                      ? 'border-blue-500 bg-blue-500 text-white animate-pulse'
                      : ''
                  }
                  ${
                    state === 'pending'
                      ? 'border-gray-300 bg-white text-gray-300'
                      : ''
                  }
                `}
                >
                  {state === 'done' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-xs font-bold">{i + 1}</span>
                  )}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 my-1 ${
                      state === 'done'
                        ? 'bg-green-400'
                        : 'bg-gray-200 border-l-2 border-dashed border-gray-300'
                    }`}
                    style={{ minHeight: 32 }}
                  />
                )}
              </div>
              {/* Content */}
              <div className="pb-6">
                <p
                  className={`text-sm font-semibold ${
                    state === 'active'
                      ? 'text-blue-600'
                      : state === 'done'
                      ? 'text-green-700'
                      : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-xs text-gray-400">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
