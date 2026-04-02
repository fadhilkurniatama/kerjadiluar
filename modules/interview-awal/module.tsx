'use client';

import { useState } from 'react';
import {
  useInterviews,
  useConfirmInterview,
} from '@/hooks/interview-awal/hook';
import { TInterview, TInterviewFilters } from '@/hooks/interview-awal/type.d';
import InterviewHero from './components/interview-hero';
import InterviewFilters from './components/interview-filters';
import InterviewCard from './components/interview-card';
import InterviewCardSkeleton from './components/interview-card-skeleton';
import EmptyState from './components/empty-state';
import ConfirmModal from './components/confirm-modal';

export default function InterviewAwalModule() {
  const [filters, setFilters] = useState<TInterviewFilters>({});
  const [confirmTarget, setConfirmTarget] = useState<TInterview | null>(null);

  const {
    data: interviews,
    isLoading,
    isError,
    refetch,
  } = useInterviews(filters);
  const confirmMutation = useConfirmInterview();

  const handleConfirm = () => {
    if (!confirmTarget) return;
    confirmMutation.mutate(confirmTarget.id, {
      onSuccess: () => setConfirmTarget(null),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <InterviewHero interviews={interviews || []} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="mb-6">
          <InterviewFilters filters={filters} onChange={setFilters} />
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <InterviewCardSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-gray-500">Gagal memuat data interview.</p>
            <button
              onClick={() => refetch()}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              Coba Lagi
            </button>
          </div>
        ) : !interviews || interviews.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interviews.map((iv) => (
              <InterviewCard
                key={iv.id}
                interview={iv}
                onConfirm={setConfirmTarget}
              />
            ))}
          </div>
        )}
      </main>

      {/* Confirm Modal */}
      {confirmTarget && (
        <ConfirmModal
          interview={confirmTarget}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmTarget(null)}
          isLoading={confirmMutation.isLoading}
        />
      )}
    </div>
  );
}
