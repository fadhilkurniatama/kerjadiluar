'use client';

import { Edit, Trash2 } from 'lucide-react';
import { TProgramPersiapan } from '@/hooks/admin/program-persiapan/type.d';
import { LEVEL_LABELS } from '@/hooks/admin/program-persiapan/constant';
import { PaginatedResponse } from '@/types/common';
import { useState } from 'react';

function getStatusBadgeColor(status: string): string {
  if (status === 'published') return 'bg-green-100 text-green-700';
  if (status === 'draft') return 'bg-gray-100 text-gray-700';
  return 'bg-red-100 text-red-700';
}

function getLevelBadgeColor(level: string): string {
  if (level === 'beginner') return 'bg-blue-100 text-blue-700';
  if (level === 'intermediate') return 'bg-yellow-100 text-yellow-700';
  return 'bg-purple-100 text-purple-700';
}

function formatPrice(price: number, isFree: boolean): string {
  if (isFree) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

type Props = {
  data: PaginatedResponse<TProgramPersiapan>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onEdit: (program: TProgramPersiapan) => void;
  onDelete: (id: string) => void;
};

export default function ProgramTable({
  data,
  onPageChange,
  onLimitChange,
  onEdit,
  onDelete,
}: Props) {
  const { data: programs, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      onDelete(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Nama Program</th>
              <th className="px-4 py-3 font-medium">Kategori</th>
              <th className="px-4 py-3 font-medium">Level</th>
              <th className="px-4 py-3 font-medium">Modul</th>
              <th className="px-4 py-3 font-medium">Harga</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr
                key={p.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.duration}</p>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                    {p.categoryLabel}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getLevelBadgeColor(
                      p.level
                    )}`}
                  >
                    {LEVEL_LABELS[p.level]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {p.totalModules} modul
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {formatPrice(p.price, p.isFree)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getStatusBadgeColor(
                      p.status
                    )}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(p)}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                        deleteConfirm === p.id
                          ? 'bg-red-600 text-white'
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                      title={
                        deleteConfirm === p.id
                          ? 'Klik lagi untuk konfirmasi'
                          : 'Hapus'
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {programs.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Tidak ada program ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>
            Menampilkan {start}-{end} dari {total}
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
