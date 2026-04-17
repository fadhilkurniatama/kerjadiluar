'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, Eye, MessageSquare } from 'lucide-react';
import { TLamaranDetail, TLamaranUpdateStatus } from '@/hooks/admin/lamaran';

interface LamaranActionsProps {
  data: TLamaranDetail;
  onUpdateStatus: (data: TLamaranUpdateStatus) => void;
  isLoading: boolean;
}

export function LamaranActions({ data, onUpdateStatus, isLoading }: LamaranActionsProps) {
  const [showStatusForm, setShowStatusForm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<TLamaranDetail['status']>(data.status);
  const [notes, setNotes] = useState(data.notes || '');
  const [matchScore, setMatchScore] = useState(data.matchScore || 0);

  const handleSubmit = () => {
    onUpdateStatus({
      status: selectedStatus,
      notes: notes.trim() || undefined,
      matchScore: matchScore || undefined,
    });
    setShowStatusForm(false);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Aksi</h2>

      {!showStatusForm ? (
        <div className="space-y-3">
          <button
            onClick={() => setShowStatusForm(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Update Status
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setSelectedStatus('accepted');
                setShowStatusForm(true);
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Terima
            </button>
            <button
              onClick={() => {
                setSelectedStatus('rejected');
                setShowStatusForm(true);
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Tolak
            </button>
          </div>

          <button
            onClick={() => {
              setSelectedStatus('reviewed');
              setShowStatusForm(true);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Eye className="w-4 h-4" />
            Tandai Direview
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="pending">Pending</option>
              <option value="reviewed">Direview</option>
              <option value="accepted">Diterima</option>
              <option value="rejected">Ditolak</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Match Score (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={matchScore}
              onChange={(e) => setMatchScore(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Catatan</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Tambahkan catatan untuk lamaran ini..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Menyimpan...' : 'Simpan'}
            </button>
            <button
              onClick={() => setShowStatusForm(false)}
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
