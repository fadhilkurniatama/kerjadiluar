'use client';

import { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';

type Props = {
  open: boolean;
  wawancaraId: string;
  participantName: string;
  onClose: () => void;
  onSubmit: (result: 'passed' | 'failed', notes: string) => void;
  isLoading?: boolean;
};

export default function WawancaraResultModal({
  open,
  wawancaraId,
  participantName,
  onClose,
  onSubmit,
  isLoading,
}: Props) {
  const [result, setResult] = useState<'passed' | 'failed'>('passed');
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(result, notes);
  };

  const handleClose = () => {
    setResult('passed');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Update Hasil Wawancara
          </h2>
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <p className="text-sm text-gray-600">
            Peserta:{' '}
            <span className="font-semibold text-gray-900">
              {participantName}
            </span>
          </p>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Hasil *
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setResult('passed')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium transition-colors ${
                  result === 'passed'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <CheckCircle className="h-4 w-4" /> Lulus
              </button>
              <button
                type="button"
                onClick={() => setResult('failed')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium transition-colors ${
                  result === 'failed'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <XCircle className="h-4 w-4" /> Tidak Lulus
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Catatan
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none resize-none"
              placeholder="Catatan hasil wawancara..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading ? 'Menyimpan...' : 'Simpan Hasil'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
