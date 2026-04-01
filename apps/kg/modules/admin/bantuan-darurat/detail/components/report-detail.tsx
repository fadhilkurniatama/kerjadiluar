'use client';

import { useState } from 'react';
import { User, Calendar, AlertTriangle } from 'lucide-react';
import { TEmergencyReport } from '@/hooks/admin/bantuan-darurat';

interface Props {
  report: TEmergencyReport;
  onUpdateStatus: (
    status: 'reported' | 'in-progress' | 'resolved',
    notes?: string
  ) => void;
  isLoading?: boolean;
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
    'in-progress': 'Dalam Proses',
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

export function ReportDetail({ report, onUpdateStatus, isLoading }: Props) {
  const [newStatus, setNewStatus] = useState<
    'reported' | 'in-progress' | 'resolved'
  >(report.status);
  const [handlingNotes, setHandlingNotes] = useState(
    report.handlingNotes || ''
  );

  const handleUpdateStatus = () => {
    if (
      newStatus !== report.status ||
      handlingNotes !== (report.handlingNotes || '')
    ) {
      onUpdateStatus(newStatus, handlingNotes);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Laporan Darurat
              </h2>
              <p className="text-gray-600">ID: {report.id}</p>
            </div>
          </div>
          {getStatusBadge(report.status)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <div className="font-medium text-gray-900">
                {report.participantName}
              </div>
              <div className="text-sm text-gray-500">Pelapor</div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <div className="font-medium text-gray-900">
                {formatDate(report.reportedAt)}
              </div>
              <div className="text-sm text-gray-500">Tanggal Laporan</div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 flex items-center justify-center">
              {getTypeBadge(report.type)}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">
          Deskripsi Kejadian
        </h3>
        <p className="text-gray-700 whitespace-pre-wrap">
          {report.description}
        </p>
      </div>

      {/* Status Update */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Update Status & Catatan
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status Penanganan
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="reported">Dilaporkan</option>
              <option value="in-progress">Dalam Proses</option>
              <option value="resolved">Selesai</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catatan Penanganan
            </label>
            <textarea
              value={handlingNotes}
              onChange={(e) => setHandlingNotes(e.target.value)}
              rows={4}
              placeholder="Masukkan catatan penanganan..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleUpdateStatus}
            disabled={
              isLoading ||
              (newStatus === report.status &&
                handlingNotes === (report.handlingNotes || ''))
            }
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Menyimpan...' : 'Update Status'}
          </button>
        </div>
      </div>

      {/* Handling History */}
      {(report.handledBy || report.handlingNotes) && (
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Riwayat Penanganan
          </h3>

          <div className="space-y-3">
            {report.handledBy && (
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Ditangani oleh:{' '}
                </span>
                <span className="text-sm text-gray-900">
                  {report.handledBy}
                </span>
              </div>
            )}

            {report.handlingNotes && (
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Catatan:{' '}
                </span>
                <p className="text-sm text-gray-900 mt-1 whitespace-pre-wrap">
                  {report.handlingNotes}
                </p>
              </div>
            )}

            {report.resolvedAt && (
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Diselesaikan pada:{' '}
                </span>
                <span className="text-sm text-gray-900">
                  {formatDate(report.resolvedAt)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
