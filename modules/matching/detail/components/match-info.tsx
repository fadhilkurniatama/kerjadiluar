'use client';

import { TMatch } from '@/hooks/matching';
import {
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  CheckCircle2,
  XCircle,
  Building2,
} from 'lucide-react';
import Link from 'next/link';

interface MatchInfoProps {
  match: TMatch;
}

export default function MatchInfo({ match }: MatchInfoProps) {
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 70) return 'bg-green-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getProgressColor = (score: number) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const countryFlag = match.country === 'Jepang' ? '🇯🇵' : '🇰🇷';

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <div className={`${getScoreBgColor(match.matchScore)} rounded-lg p-8 text-center`}>
        <p className="text-sm font-medium text-gray-700 mb-2">Skor Kecocokan</p>
        <p className={`text-6xl font-bold ${getScoreColor(match.matchScore)} mb-4`}>
          {match.matchScore}%
        </p>
        <div className="w-full bg-white/50 rounded-full h-3 mb-2">
          <div
            className={`h-3 rounded-full ${getProgressColor(match.matchScore)}`}
            style={{ width: `${match.matchScore}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">
          {match.matchScore >= 70
            ? 'Sangat Cocok'
            : match.matchScore >= 40
              ? 'Cukup Cocok'
              : 'Kurang Cocok'}
        </p>
      </div>

      {/* Job Info */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{match.lowonganTitle}</h2>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-gray-700">
            <Building2 className="w-5 h-5 text-gray-400" />
            <span className="font-medium">{match.company}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5 text-gray-400" />
            <span>
              {countryFlag} {match.country}
            </span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Briefcase className="w-5 h-5 text-gray-400" />
            <span>{match.position}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <DollarSign className="w-5 h-5 text-gray-400" />
            <span>{match.salary}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Calendar className="w-5 h-5 text-gray-400" />
            <span>Matched pada {new Date(match.matchedAt).toLocaleDateString('id-ID')}</span>
          </div>
        </div>
      </div>

      {/* Reasons */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {match.status === 'not-matched' ? 'Alasan Tidak Match' : 'Alasan Match'}
        </h3>
        <ul className="space-y-3">
          {match.reasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-3">
              {match.status === 'not-matched' ? (
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              )}
              <span className="text-gray-700">{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      {match.status === 'matched' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tertarik dengan lowongan ini?</h3>
          <p className="text-gray-600 mb-4">
            Lanjutkan ke tahap interview untuk mendapatkan kesempatan bekerja di {match.company}
          </p>
          <Link
            href="/interview-awal"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Lanjut ke Interview
          </Link>
        </div>
      )}
    </div>
  );
}
