'use client';

import { useState } from 'react';
import { X, FileText, CheckCircle, XCircle } from 'lucide-react';
import { TMatching } from '@/hooks/admin/matching/type.d';
import { useReviewMatching } from '@/hooks/admin/matching/hook';

type Props = {
  matching: TMatching | null;
  onClose: () => void;
};

export default function CvReviewModal({ matching, onClose }: Props) {
  const [notes, setNotes] = useState('');
  const reviewMutation = useReviewMatching();

  if (!matching) return null;

  const handleDecision = (status: 'approved' | 'rejected') => {
    reviewMutation.mutate(
      { id: matching.id, form: { status, adminNotes: notes } },
      { onSuccess: onClose }
    );
  };

  const criteriaLabels: Record<string, string> = {
    bahasa: 'Bahasa',
    skill: 'Skill',
    experience: 'Pengalaman',
    tipe: 'Tipe Kontrak',
    gaji: 'Gaji',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Review CV & Matching</h2>
            <p className="text-sm text-gray-500">{matching.participantName} → {matching.lowonganTitle}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Skor Keseluruhan */}
          <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <span className="text-xl font-bold text-blue-700">{matching.score}%</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Skor Matching Keseluruhan</p>
              <p className="text-sm text-gray-500">
                {matching.score >= 80 ? 'Sangat Cocok' : matching.score >= 70 ? 'Cukup Cocok' : 'Kurang Cocok'}
              </p>
            </div>
          </div>

          {/* Breakdown Kriteria */}
          <div>
            <p className="mb-3 text-sm font-medium text-gray-700">Breakdown Kriteria</p>
            <div className="space-y-2">
              {Object.entries(matching.criteria).map(([key, val]) => (
                <div key={key} className="flex items-center gap-3">
                  <span className="w-28 text-sm text-gray-600">{criteriaLabels[key]}</span>
                  <div className="flex-1 rounded-full bg-gray-200 h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm font-medium text-gray-700">{val}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link CV */}
          <a
            href={matching.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm text-blue-600 hover:bg-blue-50"
          >
            <FileText className="h-4 w-4" />
            Lihat CV Peserta ({matching.participantName})
          </a>

          {/* Catatan Admin */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Catatan Admin (opsional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Tambahkan catatan untuk peserta atau tim..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-red-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Batal
          </button>
          <button
            onClick={() => handleDecision('rejected')}
            disabled={reviewMutation.isLoading}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
          >
            <XCircle className="h-4 w-4" />
            Tolak
          </button>
          <button
            onClick={() => handleDecision('approved')}
            disabled={reviewMutation.isLoading}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
          >
            <CheckCircle className="h-4 w-4" />
            Setujui
          </button>
        </div>
      </div>
    </div>
  );
}
