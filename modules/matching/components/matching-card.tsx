'use client';

import { TMatch } from '@/hooks/matching';
import { 
  MapPin, 
  Briefcase, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  XCircle,
  Code,
  Factory,
  UtensilsCrossed,
  Heart,
  Wrench,
  HardHat,
  Palette,
  Package
} from 'lucide-react';
import Link from 'next/link';

interface MatchingCardProps {
  match: TMatch;
}

export default function MatchingCard({ match }: MatchingCardProps) {
  const getCategoryIcon = (category: string) => {
    const icons = {
      technology: <Code className="w-5 h-5" />,
      manufacturing: <Factory className="w-5 h-5" />,
      hospitality: <UtensilsCrossed className="w-5 h-5" />,
      healthcare: <Heart className="w-5 h-5" />,
      construction: <HardHat className="w-5 h-5" />,
      engineering: <Wrench className="w-5 h-5" />,
      creative: <Palette className="w-5 h-5" />,
      logistics: <Package className="w-5 h-5" />,
    };
    return icons[category as keyof typeof icons] || icons.technology;
  };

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
      pending: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
      matched: 'bg-green-50 text-green-700 border border-green-200',
      'not-matched': 'bg-red-50 text-red-700 border border-red-200',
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
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-red-100">
      {/* Header with Red Gradient Background and Geometric Pattern */}
      <div className="relative bg-gradient-to-br from-red-base via-crimson-base to-red-600 p-6 overflow-hidden">
        {/* Geometric Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(30deg, transparent 12%, rgba(255, 255, 255, 0.3) 12%, rgba(255, 255, 255, 0.3) 13%, transparent 13%),
              linear-gradient(150deg, transparent 12%, rgba(255, 255, 255, 0.3) 12%, rgba(255, 255, 255, 0.3) 13%, transparent 13%),
              linear-gradient(30deg, transparent 37%, rgba(255, 255, 255, 0.2) 37%, rgba(255, 255, 255, 0.2) 38%, transparent 38%),
              linear-gradient(150deg, transparent 37%, rgba(255, 255, 255, 0.2) 37%, rgba(255, 255, 255, 0.2) 38%, transparent 38%)
            `,
            backgroundSize: '70px 120px',
            backgroundPosition: '0 0, 0 0, 40px 60px, 40px 60px',
          }}
        ></div>

        {/* Decorative Circles */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-lg text-white border border-white/30">
                {getCategoryIcon(match.category)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1 line-clamp-1 drop-shadow-sm">
                  {match.lowonganTitle}
                </h3>
                <p className="text-sm text-white/90 font-medium">{match.company}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wide">
              {match.category}
            </span>
            {getStatusBadge(match.status)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-2.5 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 flex-shrink-0 text-red-base" />
            <span>
              {countryFlag} {match.country}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase className="w-4 h-4 flex-shrink-0 text-red-base" />
            <span className="line-clamp-1">{match.position}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="w-4 h-4 flex-shrink-0 text-red-base" />
            <span className="line-clamp-1 font-semibold text-gray-700">{match.salary}</span>
          </div>
        </div>

        {/* Score */}
        <div className="mb-4 p-4 bg-gradient-to-br from-gray-50 to-red-50/30 rounded-lg border border-red-100/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Skor Kecocokan</span>
            <span className={`text-2xl font-bold ${getScoreTextColor(match.matchScore)}`}>
              {match.matchScore}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-2.5 rounded-full transition-all duration-500 ${getScoreColor(match.matchScore)}`}
              style={{ width: `${match.matchScore}%` }}
            ></div>
          </div>
        </div>

        {/* Reasons */}
        {match.reasons.length > 0 && (
          <div className="mb-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              {isMatched ? 'Alasan Match:' : 'Alasan Tidak Match:'}
            </p>
            <ul className="space-y-2">
              {match.reasons.slice(0, 2).map((reason, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  {isMatched ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  )}
                  <span className="line-clamp-2 leading-relaxed">{reason}</span>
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

        {/* CTA Button */}
        <Link
          href={`/matching/${match.id}`}
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-red-base to-crimson-base text-white rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300 font-semibold"
        >
          Lihat Detail
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
