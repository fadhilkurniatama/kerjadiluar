'use client';

import { Eye } from 'lucide-react';
import {
  TEmergencyReport,
  PaginatedResponse,
} from '../../../../hooks/admin/bantuan-darurat';

interface Props {
  data: PaginatedResponse<TEmergencyReport>;
  onViewDetail: (id: string) => void;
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
      className={`px-2 py-1 rounded-full text-xs font-medium ${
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

export function ReportTable({ data, onViewDetail }: Props) {
  return (
    <div className="bg-white rounded-lg border overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Peserta
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Jenis
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Deskripsi
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Tanggal
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.data.map((report) => (
            <tr key={report.id} className="hover:bg-gray-50">
              <td className="px-4 py-4">
                <div className="font-medium text-gray-900">
                  {report.participantName}
                </div>
              </td>
              <td className="px-4 py-4">{getTypeBadge(report.type)}</td>
              <td className="px-4 py-4">
                <div className="text-gray-900 line-clamp-2 max-w-xs">
                  {report.description}
                </div>
              </td>
              <td className="px-4 py-4">
                <div className="space-y-1">
                  {getStatusBadge(report.status)}
                  {report.handledBy && (
                    <div className="text-xs text-gray-500">
                      oleh {report.handledBy}
                    </div>
                  )}
                </div>
              </td>
              <td className="px-4 py-4">
                <div className="text-gray-900">
                  {formatDate(report.reportedAt)}
                </div>
              </td>
              <td className="px-4 py-4">
                <button
                  onClick={() => onViewDetail(report.id)}
                  className="p-1 text-blue-600 hover:text-blue-800"
                  title="Lihat Detail"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
