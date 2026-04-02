'use client';

import { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import { TPembiayaanPengajuan } from '@/hooks/admin/pembiayaan/type.d';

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
    month: 'long',
    year: 'numeric',
  });
}

type Props = {
  pengajuan: TPembiayaanPengajuan;
  onApprove: (id: string, notes?: string) => void;
  onReject: (id: string, notes: string) => void;
  onClose: () => void;
  isLoading?: boolean;
};

export default function PengajuanReviewModal({
  pengajuan,
  onApprove,
  onReject,
  onClose,
  isLoading,
}: Props) {
  const [notes, setNotes] = useState(pengajuan.notes || '');

  const canReview = pengajuan.status === 'pending';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Review Pengajuan</h2>
          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-400" />
          </button>
        </div>

        <div className="space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
          {[
            { label: 'Peserta', value: pengajuan.participantName },
            { label: 'Email', value: pengajuan.participantEmail },
            { label: 'Skema', value: pengajuan.skemaName },
            { label: 'Tipe', value: pengajuan.skemaType },
            { label: 'Jumlah', value: formatRp(pengajuan.amount) },
            {
              label: 'Tanggal Pengajuan',
              value: formatDate(pengajuan.createdAt),
            },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span className="text-gray-500">{label}</span>
              <span className="font-medium text-gray-800">{value}</span>
            </div>
          ))}
        </div>

        {!canReview && (
          <div className="mt-3 rounded-lg bg-yellow-50 px-4 py-2 text-sm text-yellow-700">
            Pengajuan ini sudah diproses (status: {pengajuan.status}).
          </div>
        )}

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Catatan
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            disabled={!canReview}
            rows={3}
            placeholder="Tambahkan catatan (opsional untuk approve, wajib untuk reject)"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400"
          />
        </div>

        {canReview && (
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => onApprove(pengajuan.id, notes)}
              disabled={isLoading}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700 disabled:opacity-50"
            >
              <CheckCircle className="h-4 w-4" /> Approve
            </button>
            <button
              onClick={() => {
                if (!notes.trim()) {
                  alert('Catatan wajib diisi untuk menolak pengajuan');
                  return;
                }
                onReject(pengajuan.id, notes);
              }}
              disabled={isLoading}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
            >
              <XCircle className="h-4 w-4" /> Reject
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
