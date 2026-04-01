'use client';

import { TPembekalanProgress } from '@/hooks/admin/pembekalan/type.d';

type Props = {
  participants: TPembekalanProgress[];
};

function getStatusBadgeColor(status: string): string {
  if (status === 'completed') return 'bg-green-100 text-green-700';
  if (status === 'in-progress') return 'bg-blue-100 text-blue-700';
  return 'bg-gray-100 text-gray-700';
}

function getStatusLabel(status: string): string {
  if (status === 'completed') return 'Selesai';
  if (status === 'in-progress') return 'Sedang Berjalan';
  return 'Belum Mulai';
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function PembekalanProgress({ participants }: Props) {
  if (participants.length === 0) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Progress Peserta
        </h3>
        <p className="text-center text-gray-400 py-8">
          Belum ada peserta yang terdaftar.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Progress Peserta ({participants.length})
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Nama</th>
              <th className="px-4 py-3 font-medium">Progress</th>
              <th className="px-4 py-3 font-medium">Modul Selesai</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Tanggal Mulai</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => (
              <tr
                key={p.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">
                    {p.participantName}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-600 w-10">
                      {p.progress}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {p.completedModules}/{p.totalModules}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getStatusBadgeColor(
                      p.status
                    )}`}
                  >
                    {getStatusLabel(p.status)}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400">
                  {formatDate(p.startedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
