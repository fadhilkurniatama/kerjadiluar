'use client';

import { TMatch } from '@/hooks/matching';
import { MapPin, Briefcase, DollarSign, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

interface MatchingCardProps {
  match: TMatch;
}

export default function MatchingCard({ match }: MatchingCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      matched: 'bg-green-100 text-green-800',
      'not-matched': 'bg-red-100 text-red-800',
    };
    const labels = {
      pending: 'Pending',
      matched: 'Matched',
      'not-matched': 'Not Matched',
    };
    return (
      <span
        className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${badges[status as keyof typeof badges]}`}
      >
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const countryFlag = match.country === 'Jepang' ? '🇯🇵' : '🇰🇷';
  const isMatched = match.status === 'matched';

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
            {match.lowonganTitle}
          </h3>
          <p className="text-sm text-gray-600 font-medium">{match.company}</p>
        </div>
        <div className="ml-2">{getStatusBadge(match.status)}</div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span>
            {countryFlag} {match.country}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Briefcase className="w-4 h-4 flex-shrink-0" />
          <span className="line-clamp-1">{match.position}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <DollarSign className="w-4 h-4 flex-shrink-0" />
          <span className="line-clamp-1">{match.salary}</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">Skor Kecocokan</span>
          <span className={`text-xl font-bold ${getScoreTextColor(match.matchScore)}`}>
            {match.matchScore}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getScoreColor(match.matchScore)}`}
            style={{ width: `${match.matchScore}%` }}
          ></div>
        </div>
      </div>

      {match.reasons.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            {isMatched ? 'Alasan Match:' : 'Alasan Tidak Match:'}
          </p>
          <ul className="space-y-1.5">
            {match.reasons.slice(0, 2).map((reason, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                {isMatched ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                )}
                <span className="line-clamp-2">{reason}</span>
              </li>
            ))}
          </ul>
          {match.reasons.length > 2 && (
            <p className="text-xs text-gray-500 mt-2 ml-6">
              +{match.reasons.length - 2} alasan lainnya
            </p>
          )}
        </div>
      )}

      <Link
        href={`/matching/${match.id}`}
        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Lihat Detail
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
