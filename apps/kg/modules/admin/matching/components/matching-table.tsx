'use client';

import { useState } from 'react';
import { Eye, Check, X, ChevronDown, ChevronUp } from 'lucide-react';
import { TMatching, PaginatedResponse } from '../../../../hooks/admin/matching';

interface Props {
  data: PaginatedResponse<TMatching>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-yellow-500';
  return 'bg-red-500';
}

function getStatusBadge(status: string) {
  const styles = {
    suggested: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const labels = {
    suggested: 'Disarankan',
    approved: 'Disetujui',
    rejected: 'Ditolak',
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

function formatDate(dateStr?: string): string {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function MatchingTable({
  data,
  onPageChange,
  onLimitChange,
  onApprove,
  onReject,
}: Props) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState<string | null>(null);

  const handleReject = (id: string) => {
    if (rejectReason.trim()) {
      onReject(id, rejectReason);
      setShowRejectModal(null);
      setRejectReason('');
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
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
                Lowongan
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Perusahaan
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
            {data.data.map((item) => (
              <>
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div>
                      <div className="font-medium text-gray-900">
                        {item.participantName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {item.participantEmail}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-900">
                      {item.lowonganTitle}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-gray-900">{item.company}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getScoreColor(
                            item.score
                          )}`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{item.score}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      {getStatusBadge(item.status)}
                      {item.reviewedBy && (
                        <div className="text-xs text-gray-500">
                          oleh {item.reviewedBy} • {formatDate(item.reviewedAt)}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="p-1 text-gray-400 hover:text-gray-600"
                        title="Lihat detail"
                      >
                        {expandedRow === item.id ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {item.status === 'suggested' && (
                        <>
                          <button
                            onClick={() => onApprove(item.id)}
                            className="p-1 text-green-600 hover:text-green-800"
                            title="Setujui"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowRejectModal(item.id)}
                            className="p-1 text-red-600 hover:text-red-800"
                            title="Tolak"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>

                {/* Expanded Row */}
                {expandedRow === item.id && (
                  <tr>
                    <td colSpan={6} className="px-4 py-4 bg-gray-50">
                      <div className="space-y-3">
                        <h4 className="font-medium text-gray-900">
                          Detail Kriteria Matching
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Bahasa</div>
                            <div className="font-medium">
                              {item.criteria.bahasa}%
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Skill</div>
                            <div className="font-medium">
                              {item.criteria.skill}%
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">
                              Pengalaman
                            </div>
                            <div className="font-medium">
                              {item.criteria.experience}%
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">
                              Tipe Kontrak
                            </div>
                            <div className="font-medium">
                              {item.criteria.contractType}%
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Gaji</div>
                            <div className="font-medium">
                              {item.criteria.salary}%
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t bg-gray-50 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">
            Menampilkan {(data.page - 1) * data.limit + 1} -{' '}
            {Math.min(data.page * data.limit, data.total)} dari {data.total}{' '}
            hasil
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={data.limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>

          <div className="flex space-x-1">
            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`px-3 py-1 text-sm rounded ${
                    page === data.page
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Tolak Matching</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alasan penolakan
                </label>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Masukkan alasan penolakan..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowRejectModal(null);
                    setRejectReason('');
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Batal
                </button>
                <button
                  onClick={() => handleReject(showRejectModal)}
                  disabled={!rejectReason.trim()}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Tolak
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
