'use client';

import { Check } from 'lucide-react';
import { TKontrakStatus } from '@/hooks/kontrak/type.d';

const STEPS: { id: TKontrakStatus; label: string }[] = [
  { id: 'draft', label: 'Draft' },
  { id: 'review', label: 'Dalam Review' },
  { id: 'pending-signature', label: 'Menunggu Tanda Tangan' },
  { id: 'active', label: 'Aktif' },
];

const STATUS_ORDER: Record<TKontrakStatus, number> = {
  draft: 0,
  review: 1,
  'pending-signature': 2,
  active: 3,
};

export default function KontrakStatusTimeline({ status }: { status: TKontrakStatus }) {
  const currentIdx = STATUS_ORDER[status];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <p className="mb-5 text-sm font-semibold text-gray-700">Status Kontrak</p>
      <div className="flex items-center gap-0">
        {STEPS.map((step, i) => {
          const done = i < currentIdx;
          const active = i === currentIdx;
          return (
            <div key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
                  done ? 'border-green-500 bg-green-500 text-white' :
                  active ? 'border-blue-600 bg-blue-600 text-white' :
                  'border-gray-300 bg-white text-gray-400'
                }`}>
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`text-xs text-center leading-tight max-w-[80px] ${active ? 'font-semibold text-blue-600' : done ? 'text-green-600' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 mb-5 ${i < currentIdx ? 'bg-green-400' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
