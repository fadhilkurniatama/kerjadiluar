'use client';

import { useRouter } from 'next/navigation';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { TTes } from '@/hooks/admin/tes-sertifikasi/type.d';
import { PaginatedResponse } from '@/types/common';

function TypeBadge({ type }: { type: TTes['type'] }) {
  const map = {
    bahasa: 'bg-blue-100 text-blue-700',
    teknis: 'bg-orange-100 text-orange-700',
    keahlian: 'bg-purple-100 text-purple-700',
  };
  const labels = { bahasa: 'Bahasa', teknis: 'Teknis', keahlian: 'Keahlian' };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${map[type]}`}
    >
      {labels[type]}
    </span>
  );
}

function StatusBadge({ status }: { status: TTes['status'] }) {
  const map = {
    draft: 'bg-gray-100 text-gray-600',
    published: 'bg-green-100 text-green-700',
    archived: 'bg-red-100 text-red-600',
  };
  const labels = {
    draft: 'Draft',
    published: 'Published',
    archived: 'Archived',
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}
    >
      {labels[status]}
    </span>
  );
}

type Props = {
  data: PaginatedResponse<TTes>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onEdit: (tes: TTes) => void;
  onDelete: (id: string) => void;
};

export default function TesTable({
  data,
  onPageChange,
  onLimitChange,
  onEdit,
  onDelete,
}: Props) {
  const router = useRouter();
  const { data: tesList, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Nama Tes</th>
              <th className="px-4 py-3 font-medium">Tipe</th>
              <th className="px-4 py-3 font-medium">Level</th>
              <th className="px-4 py-3 font-medium">Passing Score</th>
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Pass Rate</th>
              <th className="px-4 py-3 font-medium">Wajib</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {tesList.map((tes) => (
              <tr
                key={tes.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{tes.name}</p>
                  <p className="text-xs text-gray-400">{tes.duration}</p>
                </td>
                <td className="px-4 py-3">
                  <TypeBadge type={tes.type} />
                </td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs">
                  {tes.level}
                </td>
                <td className="px-4 py-3 text-gray-600">{tes.passingScore}</td>
                <td className="px-4 py-3 text-gray-600">
                  {tes.participantCount}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`font-medium ${
                      tes.passRate >= 70 ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {tes.passRate}%
                  </span>
                </td>
                <td className="px-4 py-3">
                  {tes.isRequired ? (
                    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700">
                      Wajib
                    </span>
                  ) : (
                    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-500">
                      Opsional
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={tes.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        router.push(`/admin/tes-sertifikasi/${tes.id}`)
                      }
                      className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Detail
                    </button>
                    <button
                      onClick={() => onEdit(tes)}
                      className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(tes.id)}
                      className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {tesList.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Tidak ada tes ditemukan.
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
            <option value={50}>50</option>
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
