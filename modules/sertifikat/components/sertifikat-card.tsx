'use client';

import { Award, Download, Share2 } from 'lucide-react';
import { TSertifikat } from '@/hooks/sertifikat/type.d';
import { TIPE_LABELS } from '@/hooks/sertifikat/constant';

const TIPE_COLORS: Record<string, string> = {
  pelatihan: 'bg-blue-100 text-blue-700',
  tes: 'bg-green-100 text-green-700',
  pembekalan: 'bg-purple-100 text-purple-700',
  'pengalaman-kerja': 'bg-orange-100 text-orange-700',
};

export default function SertifikatCard({ item }: { item: TSertifikat }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50">
          <Award className="h-6 w-6 text-yellow-500" />
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${TIPE_COLORS[item.tipe] ?? 'bg-gray-100 text-gray-600'}`}>
          {TIPE_LABELS[item.tipe] ?? item.tipe}
        </span>
      </div>
      <div className="flex-1">
        <p className="font-semibold text-gray-900 leading-snug">{item.nama}</p>
        <p className="mt-0.5 text-sm text-gray-500">{item.issuer}</p>
        <p className="mt-1 text-xs text-gray-400">{item.tanggal}</p>
      </div>
      <div className="flex gap-2 mt-auto">
        <a href={item.downloadUrl}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-300 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50">
          <Download className="h-3.5 w-3.5" /> Download
        </a>
        <button className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50">
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
