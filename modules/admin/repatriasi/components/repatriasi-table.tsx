'use client';

import { Plane } from 'lucide-react';
import { TRepatriasi, TRepatirasStatus } from '@/hooks/admin/repatriasi/type.d';
import { useRepatriasi, useUpdateRepatirasStatus } from '@/hooks/admin/repatriasi/hook';
import { COUNTRIES } from '@/types/common';

function StatusBadge({ status }: { status: TRepatirasStatus }) {
  const map = {
    'kontrak-habis': 'bg-red-100 text-red-600',
    'tiket-diproses': 'bg-yellow-100 text-yellow-700',
    'dalam-perjalanan': 'bg-blue-100 text-blue-700',
    'sudah-tiba': 'bg-green-100 text-green-700',
  };
  const labels = {
    'kontrak-habis': 'Kontrak Habis',
    'tiket-diproses': 'Tiket Diproses',
    'dalam-perjalanan': 'Dalam Perjalanan',
    'sudah-tiba': 'Sudah Tiba',
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}>{labels[status]}</span>;
}

const NEXT_STATUS: Record<TRepatirasStatus, TRepatirasStatus | null> = {
  'kontrak-habis': 'tiket-diproses',
  'tiket-diproses': 'dalam-perjalanan',
  'dalam-perjalanan': 'sudah-tiba',
  'sudah-tiba': null,
};

const NEXT_LABEL: Record<TRepatirasStatus, string> = {
  'kontrak-habis': 'Proses Tiket',
  'tiket-diproses': 'Berangkat',
  'dalam-perjalanan': 'Sudah Tiba',
  'sudah-tiba': '',
};

export default function RepatirasTable() {
  const { data, isLoading } = useRepatriasi({ page: 1, limit: 20 });
  const updateMutation = useUpdateRepatirasStatus();

  if (isLoading) return <div className="h-64 animate-pulse rounded-xl bg-gray-100" />;

  const list = data?.data || [];

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-gray-50 text-gray-500">
            <th className="px-4 py-3 font-medium">Peserta</th>
            <th className="px-4 py-3 font-medium">Perusahaan & Negara</th>
            <th className="px-4 py-3 font-medium">Kontrak Berakhir</th>
            <th className="px-4 py-3 font-medium">Info Tiket</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {list.map((r) => {
            const nextStatus = NEXT_STATUS[r.status];
            return (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{r.participantName}</p>
                  <p className="text-xs text-gray-400">{r.participantEmail}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-gray-800">{r.company}</p>
                  <p className="text-xs text-gray-400">{COUNTRIES[r.country as keyof typeof COUNTRIES]?.flag ?? "🌐"} {COUNTRIES[r.country as keyof typeof COUNTRIES]?.label ?? r.country}</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {new Date(r.contractEndDate).toLocaleDateString('id-ID')}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{r.ticketInfo || '—'}</td>
                <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                <td className="px-4 py-3">
                  {nextStatus && (
                    <button
                      onClick={() => updateMutation.mutate({ id: r.id, status: nextStatus })}
                      disabled={updateMutation.isLoading}
                      className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100 disabled:opacity-50"
                    >
                      <Plane className="h-3.5 w-3.5" />
                      {NEXT_LABEL[r.status]}
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {list.length === 0 && <div className="py-12 text-center text-sm text-gray-400">Tidak ada data repatriasi.</div>}
    </div>
  );
}
