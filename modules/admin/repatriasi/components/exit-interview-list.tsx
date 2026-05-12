'use client';

import { Star } from 'lucide-react';
import { useExitInterviews } from '@/hooks/admin/repatriasi/hook';
import { COUNTRIES } from '@/types/common';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`h-4 w-4 ${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
      ))}
    </div>
  );
}

export default function ExitInterviewList() {
  const { data, isLoading } = useExitInterviews();

  if (isLoading) return <div className="h-48 animate-pulse rounded-xl bg-gray-100" />;

  const list = data || [];

  if (list.length === 0) {
    return <div className="rounded-xl border-2 border-dashed border-gray-200 py-16 text-center text-sm text-gray-400">Belum ada exit interview.</div>;
  }

  return (
    <div className="space-y-4">
      {list.map((ei) => (
        <div key={ei.id} className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="font-semibold text-gray-900">{ei.participantName}</p>
              <p className="text-sm text-gray-500">{ei.company} · {COUNTRIES[ei.country as keyof typeof COUNTRIES]?.flag ?? "🌐"} {COUNTRIES[ei.country as keyof typeof COUNTRIES]?.label ?? ei.country}</p>
            </div>
            <div className="text-right">
              <StarRating rating={ei.rating} />
              <p className="text-xs text-gray-400 mt-1">{new Date(ei.submittedAt).toLocaleDateString('id-ID')}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
            <div>
              <p className="mb-1 text-xs font-medium text-gray-500 uppercase tracking-wide">Pengalaman</p>
              <p className="text-gray-700">{ei.pengalaman}</p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-gray-500 uppercase tracking-wide">Saran</p>
              <p className="text-gray-700">{ei.saran}</p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-gray-500 uppercase tracking-wide">Rencana Setelah Pulang</p>
              <p className="text-gray-700">{ei.rencanaPulang}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
