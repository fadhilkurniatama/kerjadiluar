'use client';

import { TMatch } from '@/hooks/matching';
import {
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

interface MatchInfoProps {
  match: TMatch;
}

export default function MatchInfo({ match }: MatchInfoProps) {
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'from-green-500 to-green-600';
    if (score >= 40) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      matched: 'bg-green-100 text-green-800 border-green-200',
      'not-matched': 'bg-red-100 text-red-800 border-red-200',
    };
    const labels = {
      pending: 'Pending',
      matched: 'Matched',
      'not-matched': 'Not Matched',
    };
    return (
      <span
        className={`inline-flex px-4 py-2 text-sm font-semibold rounded-lg border ${badges[status as keyof typeof badges]}`}
      >
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const countryFlag = match.country === 'Jepang' ? '🇯🇵' : '🇰🇷';
  const isMatched = match.status === 'matched';
  const formattedDate = new Date(match.matchedAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className={`bg-gradient-to-r ${getScoreColor(match.matchScore)} p-8 text-white`}>
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{match.lowonganTitle}</h1>
              <p className="text-lg opacity-90">{match.company}</p>
            </div>
            {getStatusBadge(match.status)}
          </div>

          {/* Score Display */}
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mt-6">
            <div className="text-center">
              <p className="text-sm opacity-90 mb-2">Skor Kecocokan</p>
              <div className="text-6xl font-bold mb-3">{match.matchScore}%</div>
              <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
                <div
                  className="h-4 bg-white rounded-full transition-all duration-500"
                  style={{ width: `${match.matchScore}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Job Details */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Detail Lowongan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-red-base flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Negara</p>
                  <p className="font-semibold text-gray-900">
                    {countryFlag} {match.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Briefcase className="w-5 h-5 text-red-base flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Posisi</p>
                  <p className="font-semibold text-gray-900">{match.position}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <DollarSign className="w-5 h-5 text-red-base flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Gaji</p>
                  <p className="font-semibold text-gray-900">{match.salary}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-red-base flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tanggal Match</p>
                  <p className="font-semibold text-gray-900">{formattedDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reasons */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {isMatched ? 'Alasan Kecocokan' : 'Alasan Tidak Cocok'}
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <ul className="space-y-3">
                {match.reasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {isMatched ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <span className="text-gray-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          {isMatched && (
            <div className="flex gap-4">
              <Link
                href="/interview-awal"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-base text-white rounded-lg hover:bg-crimson-base transition-colors font-semibold"
              >
                Lanjut ke Interview
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/matching"
                className="px-6 py-3 border-2 border-red-base text-red-base rounded-lg hover:bg-red-50 transition-colors font-semibold"
              >
                Kembali
              </Link>
            </div>
          )}

          {!isMatched && (
            <div className="flex gap-4">
              <Link
                href="/matching"
                className="flex-1 px-6 py-3 bg-red-base text-white rounded-lg hover:bg-crimson-base transition-colors font-semibold text-center"
              >
                Kembali ke Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
