'use client';

import { useMatchDetail } from '@/hooks/matching';
import MatchInfo from './components/match-info';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface MatchingDetailModuleProps {
  id: string;
}

export default function MatchingDetailModule({ id }: MatchingDetailModuleProps) {
  const { data: match, isLoading } = useMatchDetail(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-8 animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Match Tidak Ditemukan</h2>
            <p className="text-gray-600 mb-6">Data matching yang Anda cari tidak tersedia.</p>
            <Link
              href="/matching"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Kembali ke Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/matching"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Dashboard
        </Link>

        <MatchInfo match={match} />
      </div>
    </div>
  );
}
