'use client';

import { useState } from 'react';
import { Eye } from 'lucide-react';
import { TMatching } from '@/hooks/admin/matching/type.d';
import { PaginatedResponse, COUNTRIES } from '@/types/common';
import CvReviewModal from './cv-review-modal';

function StatusBadge({ status }: { status: TMatching['status'] }) {
  const map = {
    suggested: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-600',
  };
  const labels = {
    suggested: 'Menunggu Review',
    approved: 'Disetujui',
    rejected: 'Ditolak',
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}>
      {labels[status]}
    </span>
  );
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? 'text-green-600' : score >= 70 ? 'text-yellow-600' : 'text-red-500';
  return <span className={`font-bold ${color}`}>{score}%</span>;
}

type Props = {
  data: PaginatedResponse<TMatching>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export default function MatchingTable({ data, onPageChange, onLimitChange }: Props) {
  const [selectedMatching, setSelectedMatching] = useState<TMatching | null>(null);
  const { data: list, total, page, limit, totalPages } = data;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Lowongan & Perusahaan</th>
              <th className="px-4 py-3 font-medium">Negara</th>
              <th className="px-4 py-3 font-medium">Skor</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ditinjau oleh</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{m.participantName}</p>
                  <p className="text-xs text-gray-400">{m.participantEmail}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-800">{m.lowonganTitle}</p>
                  <p className="text-xs text-gray-400">{m.company}</p>
                </td>
                <td className="px-4 py-3">
                  <span className="text-base">{COUNTRIES[m.country as keyof typeof COUNTRIES]?.flag ?? "🌐"}</span>{' '}
                  <span className="text-xs text-gray-600">{COUNTRIES[m.country as keyof typeof COUNTRIES]?.label ?? m.country}</span>
                </td>
                <td className="px-4 py-3">
                  <ScoreBadge score={m.score} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={m.status} />
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">
                  {m.reviewedBy || '—'}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedMatching(m)}
                    className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Review CV
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <div className="py-16 text-center text-sm text-gray-400">
            Tidak ada data matching ditemukan.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>
          {total > 0 ? `Menampilkan ${start}–${end} dari ${total}` : 'Tidak ada data'}
        </span>
        <div className="flex items-center gap-2">
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="rounded border border-gray-200 px-2 py-1 text-xs"
          >
            {[10, 20, 50].map((n) => (
              <option key={n} value={n}>{n} / halaman</option>
            ))}
          </select>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`h-8 w-8 rounded-lg text-xs font-medium ${
                p === page
                  ? 'bg-red-600 text-white'
                  : 'border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <CvReviewModal matching={selectedMatching} onClose={() => setSelectedMatching(null)} />
    </>
  );
}
