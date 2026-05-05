'use client';

import { useRouter } from 'next/navigation';
import { Eye, Video, Building2 } from 'lucide-react';
import { TWawancara } from '@/hooks/admin/wawancara/type.d';
import { PaginatedResponse } from '@/types/common';

function StatusBadge({ status }: { status: TWawancara['status'] }) {
  const map = {
    scheduled: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
  };
  const labels = {
    scheduled: 'Dijadwalkan',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function ResultBadge({ result }: { result?: TWawancara['result'] }) {
  if (!result || result === 'pending') {
    return (
      <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-yellow-100 text-yellow-700">
        Pending
      </span>
    );
  }
  if (result === 'passed') {
    return (
      <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700">
        Lulus
      </span>
    );
  }
  return (
    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-red-100 text-red-600">
      Tidak Lulus
    </span>
  );
}

type Props = {
  data: PaginatedResponse<TWawancara>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export default function WawancaraTable({
  data,
  onPageChange,
  onLimitChange,
}: Props) {
  const router = useRouter();
  const { data: list, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Perusahaan & Posisi</th>
              <th className="px-4 py-3 font-medium">Tanggal & Jam</th>
              <th className="px-4 py-3 font-medium">Tipe</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Hasil</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {list.map((w) => (
              <tr
                key={w.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-medium text-red-600">
                      {w.participantName?.charAt(0) ?? '-'}
                    </div>
                    <span className="font-medium text-gray-900">
                      {w.participantName ?? '-'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{w.company}</p>
                  <p className="text-xs text-gray-400">{w.position}</p>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  <p>
                    {new Date(w.date).toLocaleDateString('id-ID', {
                      dateStyle: 'medium',
                    })}
                  </p>
                  <p className="text-xs text-gray-400">{w.time} WIB</p>
                </td>
                <td className="px-4 py-3">
                  {w.type === 'online' ? (
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700">
                      <Video className="h-3 w-3" /> Online
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-orange-100 text-orange-700">
                      <Building2 className="h-3 w-3" /> Offline
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={w.status} />
                </td>
                <td className="px-4 py-3">
                  <ResultBadge result={w.result} />
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => router.push(`/admin/wawancara/${w.id}`)}
                    className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Detail
                  </button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Tidak ada wawancara ditemukan.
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
