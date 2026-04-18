'use client';

import { useState } from 'react';
import { CheckCircle, Clock, MessageSquare } from 'lucide-react';
import { TTiket, TTiketFilters, TTiketStatus } from '@/hooks/admin/customer-care/type.d';
import { useTikets, useUpdateTiket } from '@/hooks/admin/customer-care/hook';
import { PaginatedResponse } from '@/types/common';
import TiketDetailModal from './tiket-detail-modal';

function StatusBadge({ status }: { status: TTiketStatus }) {
  const map = {
    open: 'bg-red-100 text-red-600',
    'in-progress': 'bg-yellow-100 text-yellow-700',
    resolved: 'bg-green-100 text-green-700',
  };
  const labels = { open: 'Terbuka', 'in-progress': 'Diproses', resolved: 'Selesai' };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}>{labels[status]}</span>;
}

type Props = {
  filters: TTiketFilters;
  onFilterChange: (f: TTiketFilters) => void;
};

export default function TiketTable({ filters, onFilterChange }: Props) {
  const [selectedTiket, setSelectedTiket] = useState<TTiket | null>(null);
  const { data, isLoading } = useTikets(filters);
  const updateMutation = useUpdateTiket();

  if (isLoading) return <div className="h-64 animate-pulse rounded-xl bg-gray-100" />;

  const list = data?.data || [];
  const { total = 0, page = 1, limit = 10, totalPages = 1 } = data || {};

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Cari tiket atau peserta..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
          className="h-10 w-64 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        />
        <select
          value={filters.status || ''}
          onChange={(e) => onFilterChange({ ...filters, status: (e.target.value as TTiketStatus) || undefined, page: 1 })}
          className="h-10 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        >
          <option value="">Semua Status</option>
          <option value="open">Terbuka</option>
          <option value="in-progress">Diproses</option>
          <option value="resolved">Selesai</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Subjek</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ditugaskan ke</th>
              <th className="px-4 py-3 font-medium">Tanggal</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{t.participantName}</p>
                  <p className="text-xs text-gray-400">{t.participantEmail}</p>
                </td>
                <td className="px-4 py-3 max-w-xs">
                  <p className="line-clamp-1 text-gray-800">{t.subject}</p>
                </td>
                <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                <td className="px-4 py-3 text-xs text-gray-500">{t.assignedTo || '—'}</td>
                <td className="px-4 py-3 text-xs text-gray-400">
                  {new Date(t.createdAt).toLocaleDateString('id-ID')}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setSelectedTiket(t)}
                      className="flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Detail
                    </button>
                    {t.status !== 'resolved' && (
                      <button
                        onClick={() => updateMutation.mutate({ id: t.id, status: 'resolved' })}
                        className="flex items-center gap-1 rounded-lg bg-green-50 px-2.5 py-1.5 text-xs font-medium text-green-600 hover:bg-green-100"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        Selesai
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <div className="py-12 text-center text-sm text-gray-400">Tidak ada tiket ditemukan.</div>}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Total {total} tiket</span>
        <div className="flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => onFilterChange({ ...filters, page: p })}
              className={`h-8 w-8 rounded-lg text-xs font-medium ${p === page ? 'bg-red-600 text-white' : 'border border-gray-200 hover:bg-gray-50'}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <TiketDetailModal tiket={selectedTiket} onClose={() => setSelectedTiket(null)} />
    </>
  );
}
