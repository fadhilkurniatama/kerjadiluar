'use client';

import { Target, TrendingUp, CheckCircle } from 'lucide-react';
import { useMatches } from '@/hooks/matching';

export default function MatchingHero() {
  const { data: matches } = useMatches();

  const totalMatches = matches?.length || 0;
  const matchedCount = matches?.filter((m) => m.status === 'matched').length || 0;
  const avgScore =
    matches && matches.length > 0
      ? Math.round(matches.reduce((sum, m) => sum + m.matchScore, 0) / matches.length)
      : 0;

  return (
    <div className="bg-gradient-to-r from-red-base to-crimson-base rounded-lg p-8 mb-8 text-white">
      <h1 className="text-3xl font-bold mb-2">Matching Dashboard</h1>
      <p className="text-red-50 mb-6">
        Temukan lowongan yang paling cocok dengan profil Anda
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Total Match</p>
              <p className="text-2xl font-bold">{totalMatches}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Rata-rata Skor</p>
              <p className="text-2xl font-bold">{avgScore}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Matched</p>
              <p className="text-2xl font-bold">{matchedCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
