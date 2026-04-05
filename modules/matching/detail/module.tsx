'use client';

import { useMatchDetail } from '@/hooks/matching';
import { LayoutFooter } from '@/components/footer/footer-layout/footer';
import MatchInfo from './components/match-info';
import { Loader2 } from 'lucide-react';

interface MatchingDetailModuleProps {
  id: string;
}

export default function MatchingDetailModule({ id }: MatchingDetailModuleProps) {
  const { data: match, isLoading } = useMatchDetail(id);

  if (isLoading) {
    return (
      <>
        <div className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] pb-[60px] pt-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-red-base animate-spin" />
            </div>
          </div>
        </div>
        <LayoutFooter />
      </>
    );
  }

  if (!match) {
    return (
      <>
        <div className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] pb-[60px] pt-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Match Tidak Ditemukan</h2>
              <p className="text-gray-600">Data matching yang Anda cari tidak tersedia.</p>
            </div>
          </div>
        </div>
        <LayoutFooter />
      </>
    );
  }

  return (
    <>
      <div className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] pb-[60px] pt-6">
        <div className="max-w-7xl mx-auto">
          <MatchInfo match={match} />
        </div>
      </div>
      <LayoutFooter />
    </>
  );
}
