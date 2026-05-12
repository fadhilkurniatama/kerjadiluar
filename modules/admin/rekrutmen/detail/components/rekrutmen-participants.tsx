'use client';

import { useState } from 'react';
import { Mail, Briefcase } from 'lucide-react';
import { TRekrutmenDetail } from '@/hooks/admin/rekrutmen';

type RekrutmenParticipantsProps = {
  participants: TRekrutmenDetail['assignedParticipants'];
};

export function RekrutmenParticipants({ participants = [] }: RekrutmenParticipantsProps) {
  const [statusFilter, setStatusFilter] = useState<string>('');

  const filteredParticipants = statusFilter
    ? participants.filter((p) => p.status === statusFilter)
    : participants;

  const getStatusBadge = (status: string) => {
    const styles = {
      assigned: 'bg-blue-100 text-blue-800',
      interviewing: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };

    const labels = {
      assigned: 'Assigned',
      interviewing: 'Interviewing',
      accepted: 'Accepted',
      rejected: 'Rejected',
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${(styles as any)[status]}`}>
        {(labels as any)[status]}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Peserta yang Di-assign ({participants.length})
        </h3>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none text-sm"
        >
          <option value="">Semua Status</option>
          <option value="assigned">Assigned</option>
          <option value="interviewing">Interviewing</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {filteredParticipants.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {statusFilter
            ? 'Tidak ada peserta dengan status ini'
            : 'Belum ada peserta yang di-assign'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nama
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Posisi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredParticipants.map((participant) => (
                <tr key={participant.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {participant.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      {participant.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Briefcase className="w-4 h-4" />
                      {participant.position}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(participant.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
