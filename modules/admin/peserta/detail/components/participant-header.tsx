'use client';

import { TParticipant } from '@/hooks/admin/peserta/type.d';
import { COUNTRIES } from '@/types/common';

function getStatusBadge(status: string) {
  const map: Record<string, string> = {
    active: 'bg-green-100 text-green-700',
    inactive: 'bg-gray-100 text-gray-700',
    suspended: 'bg-red-100 text-red-700',
  };
  const labels: Record<string, string> = {
    active: 'Aktif',
    inactive: 'Nonaktif',
    suspended: 'Suspended',
  };
  return { color: map[status] || 'bg-gray-100 text-gray-700', label: labels[status] || status };
}

function getStageBadgeColor(stage: number): string {
  if (stage <= 4) return 'bg-blue-100 text-blue-700';
  if (stage <= 9) return 'bg-yellow-100 text-yellow-700';
  return 'bg-green-100 text-green-700';
}

export default function ParticipantHeader({ participant }: { participant: TParticipant }) {
  const country = COUNTRIES[participant.country as keyof typeof COUNTRIES];
  const statusBadge = getStatusBadge(participant.status);

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-600">
          {participant.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900">{participant.name}</h2>
          <p className="text-sm text-gray-500">{participant.email}</p>
          <p className="text-sm text-gray-500">{participant.phone}</p>
          <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${getStageBadgeColor(participant.stage)}`}>
            {participant.stageLabel}
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-400">Negara</p>
          <p className="mt-1 font-medium">{country.flag} {country.label}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-400">Paket</p>
          <p className="mt-1 font-medium">{participant.paket}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-400">Terdaftar Sejak</p>
          <p className="mt-1 font-medium">
            {new Date(participant.registeredAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-400">Status</p>
          <span className={`mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusBadge.color}`}>
            {statusBadge.label}
          </span>
        </div>
      </div>
    </div>
  );
}
