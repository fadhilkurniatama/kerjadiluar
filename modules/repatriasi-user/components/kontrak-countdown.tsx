'use client';

import { Calendar } from 'lucide-react';
import { TKontrakInfo } from '@/hooks/repatriasi-user/type.d';

export default function KontrakCountdown({ info }: { info: TKontrakInfo }) {
  const urgent = info.daysLeft <= 30;
  return (
    <div className={`rounded-xl border p-6 text-center ${urgent ? 'border-orange-200 bg-orange-50' : 'border-gray-200 bg-white'}`}>
      <p className="text-sm font-medium text-gray-500">Kontrak berakhir dalam</p>
      <p className={`mt-1 text-6xl font-black ${urgent ? 'text-orange-600' : 'text-gray-900'}`}>{info.daysLeft}</p>
      <p className={`text-lg font-semibold ${urgent ? 'text-orange-500' : 'text-gray-600'}`}>hari</p>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
        <Calendar className="h-4 w-4" />
        <span>{info.perusahaan} · Berakhir {info.endDate}</span>
      </div>
      {urgent && (
        <p className="mt-3 text-xs text-orange-600 font-medium">Segera selesaikan checklist kepulangan Anda</p>
      )}
    </div>
  );
}
