'use client';

import { FileText, Check, X } from 'lucide-react';
import { useState } from 'react';
import { TParticipantDocument } from '../../../../hooks/peserta/type.d';
import { useVerifyDocument } from '../../../../hooks/peserta/hook';

const DOC_LABELS: Record<string, string> = {
  paspor: 'Paspor',
  ijazah: 'Ijazah',
  'sertifikat-bahasa': 'Sertifikat Bahasa',
  skck: 'SKCK',
  'surat-sehat': 'Surat Sehat',
  cv: 'CV/Resume',
  foto: 'Foto Formal',
};

function getStatusBadge(status: string) {
  const map: Record<string, { color: string; label: string }> = {
    pending: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    approved: { color: 'bg-green-100 text-green-700', label: 'Approved' },
    rejected: { color: 'bg-red-100 text-red-700', label: 'Rejected' },
  };
  return map[status] || { color: 'bg-gray-100 text-gray-700', label: status };
}

export default function DocumentReview({ documents }: { documents: TParticipantDocument[] }) {
  const [reviewingDoc, setReviewingDoc] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const verifyMutation = useVerifyDocument();

  const handleVerify = (docId: string, status: 'approved' | 'rejected') => {
    verifyMutation.mutate(
      { docId, status, notes },
      {
        onSuccess: () => {
          setReviewingDoc(null);
          setNotes('');
        },
      }
    );
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Dokumen</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc) => {
          const badge = getStatusBadge(doc.status);
          const isReviewing = reviewingDoc === doc.id;

          return (
            <div key={doc.id} className="rounded-lg border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <FileText className="h-8 w-8 shrink-0 text-gray-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{doc.fileName}</p>
                  <p className="text-xs text-gray-500">{DOC_LABELS[doc.type] || doc.type}</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${badge.color}`}>
                    {badge.label}
                  </span>
                  <p className="mt-1 text-xs text-gray-400">
                    {new Date(doc.uploadedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                  {doc.notes && (
                    <p className="mt-1 text-xs text-gray-500 italic">{doc.notes}</p>
                  )}
                </div>
              </div>

              {doc.status === 'pending' && !isReviewing && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleVerify(doc.id, 'approved')}
                    className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-xs text-white hover:bg-green-700"
                  >
                    <Check className="h-3 w-3" /> Approve
                  </button>
                  <button
                    onClick={() => setReviewingDoc(doc.id)}
                    className="flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700"
                  >
                    <X className="h-3 w-3" /> Reject
                  </button>
                </div>
              )}

              {isReviewing && (
                <div className="mt-3 space-y-2">
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Alasan penolakan..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerify(doc.id, 'rejected')}
                      disabled={verifyMutation.isLoading}
                      className="rounded-lg bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {verifyMutation.isLoading ? 'Loading...' : 'Konfirmasi Reject'}
                    </button>
                    <button
                      onClick={() => { setReviewingDoc(null); setNotes(''); }}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs hover:bg-gray-50"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {documents.length === 0 && (
          <p className="col-span-full text-center text-sm text-gray-400 py-8">
            Belum ada dokumen yang diupload.
          </p>
        )}
      </div>
    </div>
  );
}
