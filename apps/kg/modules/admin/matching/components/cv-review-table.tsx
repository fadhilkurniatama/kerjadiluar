'use client';

import { useState } from 'react';
import { Download, Eye, Star } from 'lucide-react';
import { TCVReview } from '../../../../hooks/admin/matching';

interface Props {
  data: TCVReview[];
  onReview: (id: string, score: number, notes: string) => void;
}

function getStatusBadge(status: string) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-green-100 text-green-800',
  };

  const labels = {
    pending: 'Menunggu Review',
    reviewed: 'Sudah Direview',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[status as keyof typeof styles]
      }`}
    >
      {labels[status as keyof typeof labels]}
    </span>
  );
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function CVReviewTable({ data, onReview }: Props) {
  const [showReviewModal, setShowReviewModal] = useState<string | null>(null);
  const [reviewScore, setReviewScore] = useState(80);
  const [reviewNotes, setReviewNotes] = useState('');

  const handleReview = (id: string) => {
    if (reviewNotes.trim()) {
      onReview(id, reviewScore, reviewNotes);
      setShowReviewModal(null);
      setReviewScore(80);
      setReviewNotes('');
    }
  };

  const openReviewModal = (cv: TCVReview) => {
    setShowReviewModal(cv.id);
    setReviewScore(cv.score || 80);
    setReviewNotes(cv.notes || '');
  };

  return (
    <div className="bg-white rounded-lg border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Peserta
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                File CV
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tanggal Upload
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Skor
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((cv) => (
              <tr key={cv.id} className="hover:bg-gray-50">
                <td className="px-4 py-4">
                  <div className="font-medium text-gray-900">
                    {cv.participantName}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <div>
                      <div className="font-medium text-gray-900">
                        {cv.cvFileName}
                      </div>
                      <a
                        href={cv.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-gray-900">
                    {formatDate(cv.uploadedAt)}
                  </div>
                </td>
                <td className="px-4 py-4">
                  {cv.score ? (
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">{cv.score}/100</span>
                    </div>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="space-y-1">
                    {getStatusBadge(cv.status)}
                    {cv.reviewedBy && (
                      <div className="text-xs text-gray-500">
                        oleh {cv.reviewedBy}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <a
                      href={cv.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-blue-600 hover:text-blue-800"
                      title="Preview CV"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => openReviewModal(cv)}
                      className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      {cv.status === 'reviewed' ? 'Edit Review' : 'Review'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Tidak ada CV yang perlu direview
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">Review CV</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skor (1-100)
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={reviewScore}
                    onChange={(e) => setReviewScore(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>1</span>
                    <span className="font-medium text-lg text-gray-900">
                      {reviewScore}
                    </span>
                    <span>100</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catatan Review
                </label>
                <textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder="Berikan catatan mengenai CV ini..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowReviewModal(null);
                    setReviewScore(80);
                    setReviewNotes('');
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Batal
                </button>
                <button
                  onClick={() => handleReview(showReviewModal)}
                  disabled={!reviewNotes.trim()}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Simpan Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
