'use client';

import { useAlumni } from '@/hooks/admin/repatriasi/hook';
import { COUNTRIES } from '@/types/common';

export default function AlumniTable() {
  const { data, isLoading } = useAlumni();

  if (isLoading) return <div className="h-48 animate-pulse rounded-xl bg-gray-100" />;

  const list = data || [];

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-gray-50 text-gray-500">
            <th className="px-4 py-3 font-medium">Nama Alumni</th>
            <th className="px-4 py-3 font-medium">Negara Kerja</th>
            <th className="px-4 py-3 font-medium">Perusahaan</th>
            <th className="px-4 py-3 font-medium">Tanggal Pulang</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {list.map((a) => (
            <tr key={a.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{a.participantName}</td>
              <td className="px-4 py-3 text-gray-600">
                {COUNTRIES[a.country as keyof typeof COUNTRIES]?.flag ?? "🌐"} {COUNTRIES[a.country as keyof typeof COUNTRIES]?.label ?? a.country}
              </td>
              <td className="px-4 py-3 text-gray-600">{a.company}</td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {new Date(a.returnDate).toLocaleDateString('id-ID')}
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  a.status === 'tiba' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {a.status === 'tiba' ? '✈️ Sudah Tiba' : '🛫 Dalam Perjalanan'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {list.length === 0 && <div className="py-12 text-center text-sm text-gray-400">Belum ada alumni terdaftar.</div>}
    </div>
  );
}
