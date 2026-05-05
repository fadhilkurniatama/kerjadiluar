'use client';

import { TRecentParticipant } from '@/hooks/admin/dashboard/type.d';
import { COUNTRIES } from '@/types/common';
import Link from 'next/link';

function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return '1 hari lalu';
  if (diffDays < 7) return `${diffDays} hari lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
  return `${Math.floor(diffDays / 30)} bulan lalu`;
}

function getStageBadgeColor(stage: number): string {
  if (stage <= 4) return 'bg-blue-100 text-blue-700';
  if (stage <= 9) return 'bg-yellow-100 text-yellow-700';
  return 'bg-green-100 text-green-700';
}

export default function RecentParticipants({
  participants,
}: {
  participants: TRecentParticipant[];
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Peserta Terbaru</h2>
        <Link
          href="/peserta"
          className="text-sm font-medium text-red-500 hover:underline"
        >
          Lihat Semua
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="pb-3 font-medium">Nama</th>
              <th className="pb-3 font-medium">Tahap</th>
              <th className="pb-3 font-medium">Negara</th>
              <th className="pb-3 font-medium">Paket</th>
              <th className="pb-3 font-medium">Terdaftar</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => {
              const country = COUNTRIES[p.country] ?? { flag: '🌏', label: p.country };
              return (
                <tr
                  key={p.id}
                  className="border-b last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3">
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.email}</p>
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getStageBadgeColor(p.stage)}`}
                    >
                      {p.stageLabel}
                    </span>
                  </td>
                  <td className="py-3">
                    <span>{country.flag} {country.label}</span>
                  </td>
                  <td className="py-3 text-gray-600">{p.paket}</td>
                  <td className="py-3 text-gray-400">
                    {formatRelativeTime(p.registeredAt)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
