'use client';

import { TTesDetail } from '@/hooks/admin/tes-sertifikasi/type.d';
import {
  Clock,
  Users,
  TrendingUp,
  CheckCircle,
  DollarSign,
  Calendar,
} from 'lucide-react';

type Props = { tes: TTesDetail };

export default function TesInfo({ tes }: Props) {
  const avgScore =
    tes.results.length > 0
      ? Math.round(
          tes.results.reduce((sum, r) => sum + r.score, 0) / tes.results.length
        )
      : 0;

  const typeColors = {
    bahasa: 'bg-blue-100 text-blue-700',
    teknis: 'bg-orange-100 text-orange-700',
    keahlian: 'bg-purple-100 text-purple-700',
  };

  const statusColors = {
    draft: 'bg-gray-100 text-gray-600',
    published: 'bg-green-100 text-green-700',
    archived: 'bg-red-100 text-red-600',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  typeColors[tes.type]
                }`}
              >
                {tes.typeLabel}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  statusColors[tes.status]
                }`}
              >
                {tes.status}
              </span>
              {tes.isRequired && (
                <span className="rounded-full px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700">
                  Wajib
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{tes.name}</h2>
            <p className="mt-1 text-sm text-gray-500">{tes.description}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{tes.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle className="h-4 w-4 text-gray-400" />
            <span>Passing Score: {tes.passingScore}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="h-4 w-4 text-gray-400" />
            <span>
              {tes.isFree
                ? 'Gratis'
                : `Rp ${tes.price.toLocaleString('id-ID')}`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>
              {new Date(tes.schedule).toLocaleDateString('id-ID', {
                dateStyle: 'long',
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Peserta</p>
              <p className="text-2xl font-bold text-gray-900">
                {tes.participantCount}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2.5">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Pass Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {tes.passRate}%
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-2.5">
              <CheckCircle className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Rata-rata Skor</p>
              <p className="text-2xl font-bold text-gray-900">{avgScore}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
