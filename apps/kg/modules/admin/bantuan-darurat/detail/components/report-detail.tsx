'use client';

import { useState } from 'react';
import { Save, Clock, User, AlertTriangle } from 'lucide-react';
import { TEmergencyReport } from '../../../../../hooks/admin/bantuan-darurat';

interface Props {
  report: TEmergencyReport;
  onUpdateStatus: (
    status: 'reported' | 'in-progress' | 'resolved',
    notes?: string
  ) => void;
}

function getTypeBadge(type: string) {
  const styles = {
    medis: 'bg-red-100 text-red-800',
    hukum: 'bg-blue-100 text-blue-800',
    kecelakaan: 'bg-orange-100 text-orange-800',
    'kehilangan-dokumen': 'bg-purple-100 text-purple-800',
    kekerasan: 'bg-pink-100 text-pink-800',
  };

  const labels = {
    medis: 'Medis',
    hukum: 'Hukum',
    kecelakaan: 'Kecelakaan',
    'kehilangan-dokumen': 'Kehilangan Dokumen',
    kekerasan: 'Kekerasan',
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        styles[type as keyof typeof styles]
      }`}
    >
      {labels[type as keyof typeof labels]}
    </span>
  );
}

function getStatusBadge(status: string) {
  const styles = {
    reported: 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    resolved: 'bg-green-100 text-green-800',
  };

  const labels = {
    reported: 'Dilaporkan',
    'in-progress': 'Sedang Ditangani',
    resolved: 'Selesai',
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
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
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ReportDetail({ report, onUpdateStatus }: Props) {
  const [newStatus, setNewStatus] = useState(report.status);
  const [handlingNotes, setHandlingNotes] = useState(
    report.handlingNotes || ''
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      await onUpdateStatus(newStatus, handlingNotes);
    } finally {
      setIsUpdating(false);
    }
  };

  const canUpdate =
    newStatus !== report.status ||
    handlingNotes !== (report.handlingNotes || '');

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Detail Laporan Darurat
            </h1>
            <div className="flex items-center space-x-3">
              {getTypeBadge(report.type)}
              {getStatusBadge(report.status)}
            </div>
          </div>
          <div className="text-right text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>Dilaporkan: {formatDate(report.reportedAt)}</span>
            </div>
            {report.resolvedAt && (
              <div className="flex items-center space-x-1 mt-1">
                <Clock className="w-4 h-4" />
                <span>Diselesaikan: {formatDate(report.resolvedAt)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Participant Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <User className="w-4 h-4 mr-2" />
              Informasi Pelapor
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-600">Nama:</span>
                <span className="ml-2 font-medium">
                  {report.participantName}
                </span>
              </div>
              <div>
                <span className="text-gray-600">ID Peserta:</span>
                <span className="ml-2 font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                  {report.participantId}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Status Penanganan
            </h3>
            <div className="space-y-2 text-sm">
              {report.handledBy && (
                <div>
                  <span className="text-gray-600">Ditangani oleh:</span>
                  <span className="ml-2 font-medium">{report.handledBy}</span>
                </div>
              )}
              <div>
                <span className="text-gray-600">Status saat ini:</span>
                <span className="ml-2">{getStatusBadge(report.status)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Deskripsi Laporan</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-700 whitespace-pre-wrap">
            {report.description}
          </p>
        </div>
      </div>

      {/* Handling Notes & Status Update */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="font-semibold text-gray-900 mb-4">
          Update Status & Catatan Penanganan
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Status Update */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status Penanganan
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="reported">Dilaporkan</option>
              <option value="in-progress">Sedang Ditangani</option>
              <option value="resolved">Selesai</option>
            </select>
          </div>

          {/* Handling Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catatan Penanganan
            </label>
            <textarea
              value={handlingNotes}
              onChange={(e) => setHandlingNotes(e.target.value)}
              rows={4}
              placeholder="Tambahkan catatan tentang tindakan yang diambil, progress penanganan, atau informasi penting lainnya..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Current Notes Display */}
          {report.handlingNotes && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catatan Sebelumnya
              </label>
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">
                {report.handlingNotes}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!canUpdate || isUpdating}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{isUpdating ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
