'use client';

import { useState } from 'react';
import { Download, ChevronDown, Calendar } from 'lucide-react';
import { TKontrakProgram } from '@/hooks/kontrak/type.d';

export default function KontrakDetailCard({ kontrak }: { kontrak: TKontrakProgram }) {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">Durasi Program</p>
          <p className="mt-1 text-lg font-bold text-gray-900">{kontrak.durasi}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">Tanggal Mulai</p>
          <p className="mt-1 font-semibold text-gray-900 flex items-center gap-1.5"><Calendar className="h-4 w-4 text-blue-500" />{kontrak.tanggalMulai}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">Tanggal Selesai</p>
          <p className="mt-1 font-semibold text-gray-900 flex items-center gap-1.5"><Calendar className="h-4 w-4 text-blue-500" />{kontrak.tanggalSelesai}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">Benefit Program</p>
        <ul className="space-y-1.5">
          {kontrak.benefits.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">✓</span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setTermsOpen(!termsOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        Syarat & Ketentuan ({kontrak.terms.length} poin)
        <ChevronDown className={`h-4 w-4 transition-transform ${termsOpen ? 'rotate-180' : ''}`} />
      </button>
      {termsOpen && (
        <ol className="space-y-2 pl-2">
          {kontrak.terms.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600">
              <span className="shrink-0 font-semibold text-gray-400">{i + 1}.</span>{t}
            </li>
          ))}
        </ol>
      )}

      <div className="flex gap-3 pt-2">
        <a
          href={kontrak.documentUrl}
          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-colors ${
            kontrak.status === 'active' ? 'bg-blue-600 hover:bg-blue-700' : 'cursor-not-allowed bg-gray-300'
          }`}
          aria-disabled={kontrak.status !== 'active'}
        >
          <Download className="h-4 w-4" /> Download PDF
        </a>
        <a
          href="/customer-care"
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Hubungi Admin
        </a>
      </div>
    </div>
  );
}
