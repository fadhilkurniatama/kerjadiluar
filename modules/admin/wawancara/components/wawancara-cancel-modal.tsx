'use client';

import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

type Props = {
  open: boolean;
  participantName: string;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isLoading?: boolean;
};

export default function WawancaraCancelModal({
  open,
  participantName,
  onClose,
  onConfirm,
  isLoading,
}: Props) {
  const [reason, setReason] = useState('');

  if (!open) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm(reason);
  };

  const handleClose = () => {
    setReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              Batalkan Wawancara
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleConfirm} className="space-y-4 px-6 py-5">
          <p className="text-sm text-gray-600">
            Anda akan membatalkan wawancara untuk{' '}
            <span className="font-semibold text-gray-900">
              {participantName}
            </span>
            . Tindakan ini tidak dapat dibatalkan.
          </p>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Alasan Pembatalan *
            </label>
            <textarea
              required
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none resize-none"
              placeholder="Jelaskan alasan pembatalan wawancara..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Kembali
            </button>
            <button
              type="submit"
              disabled={isLoading || !reason.trim()}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading ? 'Membatalkan...' : 'Konfirmasi Batalkan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
