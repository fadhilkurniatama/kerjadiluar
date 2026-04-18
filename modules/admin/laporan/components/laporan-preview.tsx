'use client';

import { Download, Clock } from 'lucide-react';
import { TLaporanFilter, TLaporanResult } from '@/hooks/admin/laporan/type.d';
import { LAPORAN_LABELS } from '@/hooks/admin/laporan/constant';

type Props = {
  result: TLaporanResult;
  filter: TLaporanFilter;
  onDownload: () => void;
};

export default function LaporanPreview({ result, filter, onDownload }: Props) {
  const generatedAt = new Date(result.generatedAt).toLocaleString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">{LAPORAN_LABELS[result.type]}</h2>
          <p className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
            <Clock className="h-3.5 w-3.5" />
            Dibuat pada {generatedAt}
          </p>
        </div>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 sm:self-auto"
        >
          <Download className="h-4 w-4" />
          Download CSV
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Periode: {filter.dateFrom} — {filter.dateTo} · {result.rows.length} baris data
      </p>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {result.headers.map((h) => (
                <th key={h} className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {result.rows.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                {result.headers.map((h) => (
                  <td key={h} className="whitespace-nowrap px-4 py-3 text-gray-700">
                    {String(row[h] ?? '-')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
