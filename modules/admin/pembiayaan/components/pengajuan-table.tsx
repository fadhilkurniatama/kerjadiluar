'use client';

import { Eye } from 'lucide-react';
import {
  TPembiayaanPengajuan,
  TPembiayaanType,
} from '@/hooks/admin/pembiayaan/type.d';
import { PaginatedResponse } from '@/types/common';

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
  disbursed: 'bg-blue-100 text-blue-700',
};
const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  approved: 'Disetujui',
  rejected: 'Ditolak',
  disbursed: 'Dicairkan',
};
const TYPE_STYLES: Record<TPembiayaanType, string> = {
  cicilan: 'bg-blue-100 text-blue-700',
  beasiswa: 'bg-green-100 text-green-700',
  sponsor: 'bg-purple-100 text-purple-700',
};

function formatRp(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}
function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

type Props = {
  data: PaginatedResponse<TPembiayaanPengajuan>;
  onPageChange: (p: number) => void;
  onLimitChange: (l: number) => void;
  onReview: (p: TPembiayaanPengajuan) => void;
};

export default function PengajuanTable({
  data,
  onPageChange,
  onLimitChange,
  onReview,
}: Props) {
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
              <th className="px-4 py-3 font-medium">Skema</th>
              <th className="px-4 py-3 font-medium">Tipe</th>
              <th className="px-4 py-3 font-medium">Jumlah</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Tanggal</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr
                key={p.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">
                    {p.participantName}
                  </p>
                  <p className="text-xs text-gray-400">{p.participantEmail}</p>
                </td>
                <td className="px-4 py-3 text-gray-600">{p.skemaName}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      TYPE_STYLES[p.skemaType]
                    }`}
                  >
                    {p.skemaType}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-gray-800">
                  {formatRp(p.amount)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_STYLES[p.status]
                    }`}
                  >
                    {STATUS_LABELS[p.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400">
                  {formatDate(p.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onReview(p)}
                    className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-red-600 hover:bg-red-50"
                  >
                    <Eye className="h-3.5 w-3.5" /> Review
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Tidak ada pengajuan.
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
