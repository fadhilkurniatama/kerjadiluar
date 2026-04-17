'use client';

import { useState } from 'react';
import {
  useInterviews,
  useConfirmInterview,
} from '@/hooks/interview-awal/hook';
import { TInterview, TInterviewFilters } from '@/hooks/interview-awal/type.d';
import { BaseLayout } from '@/components';
import { LayoutFooter } from '@/components/footer/footer-layout';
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
    <BaseLayout>
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        <InterviewHero interviews={interviews || []} />

        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="mb-6">
            <InterviewFilters filters={filters} onChange={setFilters} />
          </div>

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
                className="mt-3 rounded-full px-4 py-2 text-sm font-semibold text-white"
                style={{
                  background:
                    'linear-gradient(135deg, #c0392b 0%, #d81b60 100%)',
                }}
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

        {confirmTarget && (
          <ConfirmModal
            interview={confirmTarget}
            onConfirm={handleConfirm}
            onCancel={() => setConfirmTarget(null)}
            isLoading={confirmMutation.isLoading}
          />
        )}
      </div>
      <LayoutFooter />
    </BaseLayout>
  );
}
