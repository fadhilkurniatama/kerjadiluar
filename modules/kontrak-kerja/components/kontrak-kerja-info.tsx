'use client';

import { Download, Building2, MapPin } from 'lucide-react';
import { TKontrakKerja } from '@/hooks/kontrak-kerja/type.d';

const FLAG: Record<TKontrakKerja['negara'], string> = { Jepang: '🇯🇵', Korea: '🇰🇷' };

export default function KontrakKerjaInfo({ kontrak }: { kontrak: TKontrakKerja }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Informasi Perusahaan</p>
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100">
              <Building2 className="h-6 w-6 text-gray-500" />
            </div>
            <div>
              <p className="font-bold text-gray-900">{kontrak.perusahaan}</p>
              <p className="flex items-center gap-1 text-sm text-gray-500">
                <MapPin className="h-3.5 w-3.5" />
                {FLAG[kontrak.negara]} {kontrak.negara} · {kontrak.industri}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Detail Kontrak</p>
          <div className="space-y-2 text-sm">
            {[
              { label: 'Posisi', value: kontrak.posisi },
              { label: 'Gaji', value: kontrak.gaji },
              { label: 'Durasi', value: kontrak.durasi },
              { label: 'Mulai', value: kontrak.startDate },
              { label: 'Selesai', value: kontrak.endDate },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between">
                <span className="text-gray-500">{label}</span>
                <span className="font-medium text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">Benefit</p>
        <div className="flex flex-wrap gap-2">
          {kontrak.benefits.map((b, i) => (
            <span key={i} className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">{b}</span>
          ))}
        </div>
      </div>

      <a
        href={kontrak.documentUrl}
        className="flex w-fit items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        <Download className="h-4 w-4" /> Download Kontrak PDF
      </a>
    </div>
  );
}
