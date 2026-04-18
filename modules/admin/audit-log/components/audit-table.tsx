'use client';

import { TAuditLog, TAuditAction } from '@/hooks/admin/audit-log/type.d';
import { PaginatedResponse } from '@/types/common';

const ACTION_STYLES: Record<TAuditAction, string> = {
  CREATE: 'bg-green-100 text-green-700',
  UPDATE: 'bg-blue-100 text-blue-700',
  DELETE: 'bg-red-100 text-red-600',
  APPROVE: 'bg-emerald-100 text-emerald-700',
  REJECT: 'bg-orange-100 text-orange-700',
  LOGIN: 'bg-gray-100 text-gray-600',
  ASSIGN: 'bg-purple-100 text-purple-700',
};

type Props = {
  data: PaginatedResponse<TAuditLog>;
  onPageChange: (p: number) => void;
};

export default function AuditTable({ data, onPageChange }: Props) {
  const { data: list, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Waktu</th>
              <th className="px-4 py-3 font-medium">Admin</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
              <th className="px-4 py-3 font-medium">Target</th>
              <th className="px-4 py-3 font-medium">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}
                </td>
                <td className="px-4 py-3 font-medium text-gray-800">{log.adminName}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${ACTION_STYLES[log.action]}`}>
                    {log.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{log.target}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{log.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">Tidak ada log ditemukan.</div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{total > 0 ? `Menampilkan ${start}–${end} dari ${total} log` : 'Tidak ada data'}</span>
        <div className="flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`h-8 w-8 rounded-lg text-xs font-medium ${p === page ? 'bg-red-600 text-white' : 'border border-gray-200 hover:bg-gray-50'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
