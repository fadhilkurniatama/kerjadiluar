'use client';

import { useRouter } from 'next/navigation';
import { Eye } from 'lucide-react';
import { TParticipant } from '@/hooks/admin/peserta/type.d';
import { COUNTRIES } from '@/types/common';
import { PaginatedResponse } from '@/types/common';

function getStageBadgeColor(stage: number): string {
  if (stage <= 4) return 'bg-blue-100 text-blue-700';
  if (stage <= 9) return 'bg-yellow-100 text-yellow-700';
  return 'bg-green-100 text-green-700';
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

type Props = {
  data: PaginatedResponse<TParticipant>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export default function ParticipantTable({ data, onPageChange, onLimitChange }: Props) {
  const router = useRouter();
  const { data: participants, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Nama</th>
              <th className="px-4 py-3 font-medium">Tahap</th>
              <th className="px-4 py-3 font-medium">Negara</th>
              <th className="px-4 py-3 font-medium">Paket</th>
              <th className="px-4 py-3 font-medium">Terdaftar</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => {
              const country = COUNTRIES[p.country] ?? { flag: '🌏', label: p.country };
              return (
                <tr
                  key={p.id}
                  className="border-b last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-medium text-red-600">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getStageBadgeColor(p.stage)}`}
                    >
                      {p.stageLabel}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {country.flag} {country.label}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.paket}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(p.registeredAt)}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => router.push(`/peserta/${p.id}`)}
                      className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Detail
                    </button>
                  </td>
                </tr>
              );
            })}
            {participants.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-gray-400">
                  Tidak ada peserta ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Menampilkan {start}-{end} dari {total}</span>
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
