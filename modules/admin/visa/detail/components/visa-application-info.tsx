'use client';

import { useState } from 'react';
import {
  TVisaApplication,
  useUpdateApplicationStatus,
  useUpdateDocumentStatus,
} from '@/hooks/admin/visa';
import { FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

interface VisaApplicationInfoProps {
  application: TVisaApplication;
}

export default function VisaApplicationInfo({ application }: VisaApplicationInfoProps) {
  const updateStatus = useUpdateApplicationStatus();
  const updateDocStatus = useUpdateDocumentStatus();
  const [notes, setNotes] = useState(application.notes || '');

  const handleStatusUpdate = async (
    status: 'pending' | 'in-process' | 'approved' | 'rejected'
  ) => {
    if (confirm(`Ubah status menjadi ${status}?`)) {
      await updateStatus.mutateAsync({ id: application.id, status, notes });
    }
  };

  const handleDocumentStatus = async (
    documentId: string,
    status: 'pending' | 'approved' | 'rejected'
  ) => {
    await updateDocStatus.mutateAsync({
      applicationId: application.id,
      documentId,
      status,
    });
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      'in-process': 'bg-blue-100 text-blue-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return badges[status as keyof typeof badges] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informasi Peserta</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Nama</p>
            <p className="text-sm font-medium text-gray-900">{application.participantName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-sm font-medium text-gray-900">{application.participantEmail}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Tipe Visa</p>
            <p className="text-sm font-medium text-gray-900">{application.visaTypeName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Negara</p>
            <span
              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                application.country === 'jp'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              {application.country === 'jp' ? 'Jepang' : 'Korea'}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(application.status)}`}>
              {application.status}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Tanggal Submit</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date(application.submittedAt).toLocaleDateString('id-ID')}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Dokumen</h2>
        <div className="space-y-3">
          {application.documents.map((doc) => (
            <div key={doc.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{doc.fileUrl}</p>
                    {doc.notes && (
                      <p className="text-xs text-red-600 mt-1">Catatan: {doc.notes}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDocumentStatus(doc.id, 'approved')}
                    className={`p-1.5 rounded ${
                      doc.status === 'approved'
                        ? 'bg-green-100 text-green-600'
                        : 'text-gray-400 hover:bg-green-50 hover:text-green-600'
                    }`}
                    title="Setujui"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDocumentStatus(doc.id, 'rejected')}
                    className={`p-1.5 rounded ${
                      doc.status === 'rejected'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-400 hover:bg-red-50 hover:text-red-600'
                    }`}
                    title="Tolak"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Catatan</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Tambahkan catatan..."
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleStatusUpdate('in-process')}
              disabled={updateStatus.isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Clock className="w-4 h-4 inline mr-2" />
              Proses
            </button>
            <button
              onClick={() => handleStatusUpdate('approved')}
              disabled={updateStatus.isLoading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              <CheckCircle className="w-4 h-4 inline mr-2" />
              Setujui
            </button>
            <button
              onClick={() => handleStatusUpdate('rejected')}
              disabled={updateStatus.isLoading}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
            >
              <XCircle className="w-4 h-4 inline mr-2" />
              Tolak
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
