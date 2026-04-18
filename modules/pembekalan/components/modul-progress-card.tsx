'use client';

import { Lock } from 'lucide-react';
import { TModulPembekalan } from '@/hooks/pembekalan/type.d';

const STATUS_CONFIG = {
  selesai: { label: 'Selesai', cls: 'bg-green-100 text-green-700' },
  progress: { label: 'Dalam Progress', cls: 'bg-blue-100 text-blue-700' },
  terkunci: { label: 'Terkunci', cls: 'bg-gray-100 text-gray-500' },
};

export default function ModulProgressCard({ modul }: { modul: TModulPembekalan }) {
  const cfg = STATUS_CONFIG[modul.status];
  const locked = modul.status === 'terkunci';

  return (
    <div className={`rounded-xl border p-5 space-y-4 ${locked ? 'border-gray-100 bg-gray-50 opacity-70' : 'border-gray-200 bg-white'}`}>
      <div className="flex items-start justify-between gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.cls}`}>{cfg.label}</span>
        {locked && <Lock className="h-4 w-4 text-gray-400" />}
      </div>

      <div>
        <p className="font-semibold text-gray-900">{modul.title}</p>
        <p className="mt-1 text-sm text-gray-500">{modul.description}</p>
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
          <span>{modul.materiSelesai}/{modul.totalMateri} materi</span>
          <span>{modul.progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className={`h-full rounded-full transition-all ${modul.status === 'selesai' ? 'bg-green-500' : 'bg-blue-500'}`}
            style={{ width: `${modul.progress}%` }}
          />
        </div>
      </div>

      <button
        disabled={locked}
        className={`w-full rounded-lg py-2 text-sm font-medium transition-colors ${
          locked ? 'cursor-not-allowed bg-gray-100 text-gray-400' :
          modul.status === 'selesai' ? 'bg-green-50 text-green-700 hover:bg-green-100' :
          'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {locked ? 'Terkunci' : modul.status === 'selesai' ? 'Lihat Kembali' : 'Lanjutkan'}
      </button>
    </div>
  );
}
