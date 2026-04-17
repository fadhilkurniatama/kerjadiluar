'use client';

import { useRouter } from 'next/navigation';
import { Calendar, Clock, MapPin, Video, User } from 'lucide-react';
import {
  TInterview,
  TInterviewStatus,
  TInterviewResult,
  TInterviewType,
} from '@/hooks/interview-awal/type.d';

const STATUS_STYLES: Record<TInterviewStatus, string> = {
  scheduled: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};
const STATUS_LABELS: Record<TInterviewStatus, string> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};
const RESULT_STYLES: Record<TInterviewResult, string> = {
  passed: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  pending: 'bg-yellow-100 text-yellow-700',
};
const RESULT_LABELS: Record<TInterviewResult, string> = {
  passed: 'Lulus',
  failed: 'Tidak Lulus',
  pending: 'Menunggu Hasil',
};
const TYPE_STYLES: Record<TInterviewType, string> = {
  online: 'bg-blue-100 text-blue-700',
  offline: 'bg-green-100 text-green-700',
};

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
  onConfirm: (interview: TInterview) => void;
};

export default function InterviewCard({ interview, onConfirm }: Props) {
  const router = useRouter();

  return (
    <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900 text-base">
            {interview.lowonganTitle}
          </h3>
          <p className="text-sm text-gray-500">
            {interview.company} · {interview.country}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              STATUS_STYLES[interview.status]
            }`}
          >
            {STATUS_LABELS[interview.status]}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              TYPE_STYLES[interview.type]
            }`}
          >
            {interview.type === 'online' ? '🎥 Online' : '📍 Offline'}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
          <span>{formatDate(interview.interviewDate)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-gray-400 shrink-0" />
          <span>{interview.interviewTime}</span>
        </div>
        <div className="flex items-center gap-2">
          {interview.type === 'online' ? (
            <Video className="h-4 w-4 text-gray-400 shrink-0" />
          ) : (
            <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
          )}
          <span className="truncate">
            {interview.type === 'online'
              ? interview.meetingLink || '-'
              : interview.location || '-'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-gray-400 shrink-0" />
          <span>{interview.interviewer}</span>
        </div>
      </div>

      {/* Result badge (only if completed) */}
      {interview.status === 'completed' && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Hasil:</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              RESULT_STYLES[interview.result]
            }`}
          >
            {RESULT_LABELS[interview.result]}
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => router.push(`/interview-awal/${interview.id}`)}
          className="flex-1 rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
        >
          Lihat Detail
        </button>
        {interview.status === 'scheduled' && (
          <button
            onClick={() => onConfirm(interview)}
            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Konfirmasi Kehadiran
          </button>
        )}
      </div>
    </div>
  );
}
