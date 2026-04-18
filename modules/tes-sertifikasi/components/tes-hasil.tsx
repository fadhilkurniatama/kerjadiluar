'use client';

import { Download } from 'lucide-react';
import { TTesHasil } from '@/hooks/tes-sertifikasi/type.d';

export default function TesHasil({ items }: { items: TTesHasil[] }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <p className="text-gray-400 text-sm">Belum ada hasil tes yang tersedia.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {['Nama Tes', 'Skor', 'Passing Score', 'Status', 'Tanggal', 'Sertifikat'].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{item.tesName}</td>
              <td className="px-4 py-3 font-bold text-gray-900">{item.skor}</td>
              <td className="px-4 py-3 text-gray-500">{item.passing_score}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  item.status === 'lulus' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {item.status === 'lulus' ? 'Lulus' : 'Tidak Lulus'}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-500">{item.tanggal}</td>
              <td className="px-4 py-3">
                {item.sertifikatUrl ? (
                  <a href={item.sertifikatUrl} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-xs font-medium">
                    <Download className="h-3.5 w-3.5" /> Download
                  </a>
                ) : (
                  <span className="text-gray-300 text-xs">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
