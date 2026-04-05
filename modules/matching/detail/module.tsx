'use client';

import { useMatchDetail } from '@/hooks/matching';
import MatchInfo from './components/match-info';
import { Loader2 } from 'lucide-react';

interface MatchingDetailModuleProps {
  id: string;
}

export default function MatchingDetailModule({ id }: MatchingDetailModuleProps) {
  const { data: match, isLoading } = useMatchDetail(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FCF9F2] py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen bg-[#FCF9F2] py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Match Tidak Ditemukan</h2>
            <p className="text-gray-600">Data matching yang Anda cari tidak tersedia.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF9F2] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MatchInfo match={match} />
      </div>
    </div>
  );
}
