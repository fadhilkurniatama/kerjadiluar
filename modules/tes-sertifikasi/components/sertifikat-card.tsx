'use client';

import { Award, Download } from 'lucide-react';
import { TSertifikatTes } from '@/hooks/tes-sertifikasi/type.d';

export default function SertifikatCard({ item }: { item: TSertifikatTes }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-50">
        <Award className="h-7 w-7 text-yellow-500" />
      </div>
      <div>
        <p className="font-semibold text-gray-900">{item.tesName}</p>
        <p className="mt-0.5 text-sm text-gray-500">{item.issuer}</p>
        <p className="mt-1 text-xs text-gray-400">Diterbitkan: {item.tanggal}</p>
      </div>
      <a
        href={item.downloadUrl}
        className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        <Download className="h-4 w-4" /> Download PDF
      </a>
    </div>
  );
}
