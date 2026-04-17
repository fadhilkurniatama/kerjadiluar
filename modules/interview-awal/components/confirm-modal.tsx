'use client';

import { X, Calendar, Clock, MapPin, Video } from 'lucide-react';
import { TInterview } from '@/hooks/interview-awal/type.d';

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

type Props = {
  interview: TInterview;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export default function ConfirmModal({
  interview,
  onConfirm,
  onCancel,
  isLoading,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Konfirmasi Kehadiran
          </h2>
          <button onClick={onCancel}>
            <X className="h-5 w-5 text-gray-400" />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-4">
          Apakah kamu yakin akan hadir di interview ini?
        </p>

        <div className="rounded-lg bg-blue-50 p-4 space-y-2 text-sm mb-6">
          <p className="font-semibold text-gray-800">
            {interview.lowonganTitle}
          </p>
          <p className="text-gray-500">
            {interview.company} · {interview.country}
          </p>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4 text-blue-500" />
            <span>{formatDate(interview.interviewDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="h-4 w-4 text-blue-500" />
            <span>{interview.interviewTime}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            {interview.type === 'online' ? (
              <Video className="h-4 w-4 text-blue-500" />
            ) : (
              <MapPin className="h-4 w-4 text-blue-500" />
            )}
            <span>
              {interview.type === 'online'
                ? interview.meetingLink
                : interview.location}
            </span>
          </div>
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
              interview.type === 'online'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {interview.type === 'online' ? '🎥 Online' : '📍 Offline'}
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Mengkonfirmasi...' : 'Ya, Saya Hadir'}
          </button>
        </div>
      </div>
    </div>
  );
}
