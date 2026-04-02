'use client';

import {
  Calendar,
  Clock,
  MapPin,
  Video,
  User,
  Building2,
  Globe,
  FileText,
} from 'lucide-react';
import {
  TInterview,
  TInterviewStatus,
  TInterviewResult,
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
  passed: '✅ Lulus',
  failed: '❌ Tidak Lulus',
  pending: '⏳ Menunggu Hasil',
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
  onConfirm: () => void;
};

export default function InterviewInfo({ interview, onConfirm }: Props) {
  return (
    <div className="space-y-6">
      {/* Main Info */}
      <div className="rounded-xl bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {interview.lowonganTitle}
            </h2>
            <p className="text-gray-500 mt-1">{interview.company}</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                STATUS_STYLES[interview.status]
              }`}
            >
              {STATUS_LABELS[interview.status]}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                interview.type === 'online'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {interview.type === 'online' ? '🎥 Online' : '📍 Offline'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-start gap-3">
            <Building2 className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Perusahaan</p>
              <p className="text-sm font-medium text-gray-800">
                {interview.company}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Globe className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Negara</p>
              <p className="text-sm font-medium text-gray-800">
                {interview.country}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Tanggal Interview</p>
              <p className="text-sm font-medium text-gray-800">
                {formatDate(interview.interviewDate)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Waktu</p>
              <p className="text-sm font-medium text-gray-800">
                {interview.interviewTime}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            {interview.type === 'online' ? (
              <Video className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            ) : (
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            )}
            <div>
              <p className="text-xs text-gray-400">
                {interview.type === 'online' ? 'Meeting Link' : 'Lokasi'}
              </p>
              {interview.type === 'online' && interview.meetingLink ? (
                <a
                  href={interview.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 hover:underline break-all"
                >
                  {interview.meetingLink}
                </a>
              ) : (
                <p className="text-sm font-medium text-gray-800">
                  {interview.location || '-'}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <User className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Interviewer</p>
              <p className="text-sm font-medium text-gray-800">
                {interview.interviewer}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Result (if completed) */}
      {interview.status === 'completed' && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-3">
            Hasil Interview
          </h3>
          <span
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              RESULT_STYLES[interview.result]
            }`}
          >
            {RESULT_LABELS[interview.result]}
          </span>
        </div>
      )}

      {/* Notes */}
      {interview.notes && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="h-5 w-5 text-gray-400" />
            <h3 className="text-base font-semibold text-gray-900">
              Catatan Interviewer
            </h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {interview.notes}
          </p>
        </div>
      )}

      {/* CTA Konfirmasi */}
      {interview.status === 'scheduled' && (
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-6">
          <h3 className="text-base font-semibold text-blue-900 mb-2">
            Konfirmasi Kehadiran
          </h3>
          <p className="text-sm text-blue-700 mb-4">
            Harap konfirmasi kehadiranmu sebelum hari interview agar tim kami
            dapat mempersiapkan segalanya.
          </p>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Konfirmasi Kehadiran
          </button>
        </div>
      )}

      {/* Confirmed info */}
      {interview.status === 'confirmed' && interview.confirmedAt && (
        <div className="rounded-xl bg-green-50 border border-green-200 p-4">
          <p className="text-sm text-green-700">
            ✅ Kehadiran dikonfirmasi pada{' '}
            {formatDate(interview.confirmedAt.split('T')[0])}
          </p>
        </div>
      )}
    </div>
  );
}
