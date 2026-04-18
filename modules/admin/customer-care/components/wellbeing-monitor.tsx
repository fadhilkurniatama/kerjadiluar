'use client';

import { AlertTriangle, Star } from 'lucide-react';
import { useWellbeing } from '@/hooks/admin/customer-care/hook';
import { TWellbeingFilters } from '@/hooks/admin/customer-care/type.d';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-4 w-4 ${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`}
        />
      ))}
    </div>
  );
}

type Props = {
  showFollowUpOnly: boolean;
  onToggleFollowUp: (v: boolean) => void;
};

export default function WellbeingMonitor({ showFollowUpOnly, onToggleFollowUp }: Props) {
  const filters: TWellbeingFilters = showFollowUpOnly ? { needsFollowUp: true } : {};
  const { data, isLoading } = useWellbeing(filters);

  const list = data?.data || [];
  const needsFollowUpCount = list.filter((w) => w.needsFollowUp).length;

  if (isLoading) return <div className="h-64 animate-pulse rounded-xl bg-gray-100" />;

  return (
    <div className="space-y-4">
      {needsFollowUpCount > 0 && !showFollowUpOnly && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700">
              {needsFollowUpCount} peserta perlu tindak lanjut segera
            </p>
            <p className="text-xs text-red-500">Rating ≤ 2 — kondisi mungkin tidak baik</p>
          </div>
          <button
            onClick={() => onToggleFollowUp(true)}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
          >
            Lihat Sekarang
          </button>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggleFollowUp(false)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${!showFollowUpOnly ? 'bg-gray-900 text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          Semua Check-in
        </button>
        <button
          onClick={() => onToggleFollowUp(true)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${showFollowUpOnly ? 'bg-red-600 text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          Perlu Follow-up
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium">Catatan</th>
              <th className="px-4 py-3 font-medium">Tanggal</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((w) => (
              <tr key={w.id} className={`hover:bg-gray-50 ${w.needsFollowUp ? 'bg-red-50/40' : ''}`}>
                <td className="px-4 py-3 font-medium text-gray-900">{w.participantName}</td>
                <td className="px-4 py-3"><StarRating rating={w.rating} /></td>
                <td className="px-4 py-3 max-w-xs">
                  <p className="line-clamp-2 text-sm text-gray-600">{w.catatan || '—'}</p>
                </td>
                <td className="px-4 py-3 text-xs text-gray-400">
                  {new Date(w.createdAt).toLocaleDateString('id-ID')}
                </td>
                <td className="px-4 py-3">
                  {w.needsFollowUp ? (
                    <span className="flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-600">
                      <AlertTriangle className="h-3 w-3" />
                      Perlu Follow-up
                    </span>
                  ) : (
                    <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-600">Baik</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <div className="py-12 text-center text-sm text-gray-400">Tidak ada data check-in.</div>}
      </div>
    </div>
  );
}
