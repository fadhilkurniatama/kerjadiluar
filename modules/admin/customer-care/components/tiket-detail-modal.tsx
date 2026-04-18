'use client';

import { X, CheckCircle, Clock } from 'lucide-react';
import { TTiket } from '@/hooks/admin/customer-care/type.d';
import { useUpdateTiket } from '@/hooks/admin/customer-care/hook';

type Props = {
  tiket: TTiket | null;
  onClose: () => void;
};

export default function TiketDetailModal({ tiket, onClose }: Props) {
  const updateMutation = useUpdateTiket();

  if (!tiket) return null;

  const statusLabel = { open: 'Terbuka', 'in-progress': 'Diproses', resolved: 'Selesai' };
  const statusColor = {
    open: 'text-red-600 bg-red-50',
    'in-progress': 'text-yellow-700 bg-yellow-50',
    resolved: 'text-green-700 bg-green-50',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">Detail Tiket</h2>
            <p className="text-xs text-gray-400">#{tiket.id}</p>
          </div>
          <button onClick={onClose}><X className="h-5 w-5 text-gray-400" /></button>
        </div>
        <div className="space-y-4 p-6">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500 mb-1">Dari</p>
            <p className="font-medium">{tiket.participantName}</p>
            <p className="text-sm text-gray-500">{tiket.participantEmail}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1">Subjek</p>
            <p className="font-semibold text-gray-900">{tiket.subject}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1">Pesan</p>
            <p className="text-sm text-gray-700 leading-relaxed">{tiket.message}</p>
          </div>

          <div className="flex gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Status</p>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColor[tiket.status]}`}>
                {statusLabel[tiket.status]}
              </span>
            </div>
            {tiket.assignedTo && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Ditugaskan ke</p>
                <p className="text-sm font-medium">{tiket.assignedTo}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-500 mb-1">Dibuat</p>
              <p className="text-sm">{new Date(tiket.createdAt).toLocaleDateString('id-ID')}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button onClick={onClose} className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">Tutup</button>
          {tiket.status === 'open' && (
            <button
              onClick={() => updateMutation.mutate({ id: tiket.id, status: 'in-progress', assignedTo: 'Admin' }, { onSuccess: onClose })}
              disabled={updateMutation.isLoading}
              className="flex items-center gap-2 rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600 disabled:opacity-50"
            >
              <Clock className="h-4 w-4" />
              Proses Sekarang
            </button>
          )}
          {tiket.status !== 'resolved' && (
            <button
              onClick={() => updateMutation.mutate({ id: tiket.id, status: 'resolved' }, { onSuccess: onClose })}
              disabled={updateMutation.isLoading}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
            >
              <CheckCircle className="h-4 w-4" />
              Tandai Selesai
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
