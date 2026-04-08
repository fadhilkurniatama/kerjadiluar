'use client';

import { useRouter } from 'next/navigation';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { TKontrak, TKontrakStatus } from '@/hooks/admin/kontrak/type.d';
import { PaginatedResponse } from '@/types/common';

const STATUS_STYLES: Record<TKontrakStatus, string> = {
  draft: 'bg-gray-100 text-gray-600',
  'in-review': 'bg-yellow-100 text-yellow-700',
  'pending-signature': 'bg-blue-100 text-blue-700',
  active: 'bg-green-100 text-green-700',
  completed: 'bg-purple-100 text-purple-700',
  terminated: 'bg-red-100 text-red-700',
};

const STATUS_LABELS: Record<TKontrakStatus, string> = {
  draft: 'Draft',
  'in-review': 'In Review',
  'pending-signature': 'Pending Signature',
  active: 'Aktif',
  completed: 'Selesai',
  terminated: 'Terminated',
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

type Props = {
  data: PaginatedResponse<TKontrak>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onDelete: (id: string) => void;
  onEdit: (kontrak: TKontrak) => void;
};

export default function KontrakTable({
  data,
  onPageChange,
  onLimitChange,
  onDelete,
  onEdit,
}: Props) {
  const router = useRouter();
  const { data: items, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Tipe</th>
              <th className="px-4 py-3 font-medium">Perusahaan</th>
              <th className="px-4 py-3 font-medium">Posisi</th>
              <th className="px-4 py-3 font-medium">Durasi</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((k) => (
              <tr
                key={k.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-medium text-red-600">
                      {k.participantName.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-900">
                      {k.participantName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                      k.type === 'program'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {k.typeLabel}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{k.company}</td>
                <td className="px-4 py-3 text-gray-600">{k.position}</td>
                <td className="px-4 py-3 text-gray-500">{k.duration}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                      STATUS_STYLES[k.status]
                    }`}
                  >
                    {STATUS_LABELS[k.status]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => router.push(`/admin/kontrak/${k.id}`)}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-red-600 hover:bg-red-50"
                    >
                      <Eye className="h-3.5 w-3.5" /> Detail
                    </button>
                    <button
                      onClick={() => onEdit(k)}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(k.id)}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-red-400 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Tidak ada kontrak ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>
            Menampilkan {start}–{end} dari {total}
          </span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="rounded border border-gray-300 px-2 py-1 text-sm"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
          <span>per halaman</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm disabled:opacity-50 hover:bg-gray-50"
          >
            Prev
          </button>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm disabled:opacity-50 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
