'use client';

import { TWawancara } from '@/hooks/admin/wawancara/type.d';
import {
  Calendar,
  Clock,
  Video,
  Building2,
  MapPin,
  User,
  FileText,
  XCircle,
} from 'lucide-react';

type Props = { wawancara: TWawancara };

export default function WawancaraInfo({ wawancara: w }: Props) {
  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
  };
  const statusLabels = {
    scheduled: 'Dijadwalkan',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  };

  const resultColors = {
    passed: 'bg-green-100 text-green-700',
    failed: 'bg-red-100 text-red-600',
    pending: 'bg-yellow-100 text-yellow-700',
  };
  const resultLabels = {
    passed: 'Lulus',
    failed: 'Tidak Lulus',
    pending: 'Pending',
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                statusColors[w.status]
              }`}
            >
              {statusLabels[w.status]}
            </span>
            {w.result && (
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  resultColors[w.result]
                }`}
              >
                {resultLabels[w.result]}
              </span>
            )}
            {w.type === 'online' ? (
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700">
                <Video className="h-3 w-3" /> Online
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-orange-100 text-orange-700">
                <Building2 className="h-3 w-3" /> Offline
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-gray-900">{w.company}</h2>
          <p className="text-gray-500">{w.position}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600">
          {w.participantName.charAt(0)}
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <User className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-400">Peserta</p>
            <p className="text-sm font-medium text-gray-900">
              {w.participantName}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <User className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-400">Interviewer</p>
            <p className="text-sm font-medium text-gray-900">{w.interviewer}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Calendar className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-400">Tanggal</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date(w.date).toLocaleDateString('id-ID', {
                dateStyle: 'long',
              })}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-400">Jam</p>
            <p className="text-sm font-medium text-gray-900">{w.time} WIB</p>
          </div>
        </div>
        <div className="flex items-start gap-3 sm:col-span-2">
          <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-400">
              {w.type === 'online' ? 'Link Meeting' : 'Lokasi'}
            </p>
            {w.type === 'online' ? (
              <a
                href={w.location}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-red-600 hover:underline break-all"
              >
                {w.location}
              </a>
            ) : (
              <p className="text-sm font-medium text-gray-900">{w.location}</p>
            )}
          </div>
        </div>
        {w.notes && (
          <div className="flex items-start gap-3 sm:col-span-2">
            <FileText className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Catatan</p>
              <p className="text-sm text-gray-700">{w.notes}</p>
            </div>
          </div>
        )}
        {w.cancelReason && (
          <div className="flex items-start gap-3 sm:col-span-2">
            <XCircle className="h-4 w-4 text-red-400 mt-0.5" />
            <div>
              <p className="text-xs text-red-400">Alasan Pembatalan</p>
              <p className="text-sm text-red-600">{w.cancelReason}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
