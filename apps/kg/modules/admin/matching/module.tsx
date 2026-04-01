'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  useMatchingResults,
  useCVReviews,
  useApproveMatch,
  useRejectMatch,
  useReviewCV,
  useOverrideMatch,
  TMatchingFilters,
} from '../../../hooks/admin/matching';
import { MatchingFilters } from './components/matching-filters';
import { MatchingTable } from './components/matching-table';
import { CVReviewTable } from './components/cv-review-table';
import { MatchingOverride } from './components/matching-override';

function ListSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse bg-gray-200 h-16 rounded-lg" />
      ))}
    </div>
  );
}

export default function MatchingModule() {
  const [activeTab, setActiveTab] = useState<'matching' | 'cv-review'>(
    'matching'
  );
  const [filters, setFilters] = useState<TMatchingFilters>({
    page: 1,
    limit: 10,
  });
  const [showOverrideModal, setShowOverrideModal] = useState(false);

  // Queries
  const {
    data: matchingData,
    isLoading: matchingLoading,
    error: matchingError,
  } = useMatchingResults(filters);
  const { data: cvData, isLoading: cvLoading, error: cvError } = useCVReviews();

  // Mutations
  const approveMatch = useApproveMatch();
  const rejectMatch = useRejectMatch();
  const reviewCV = useReviewCV();
  const overrideMatch = useOverrideMatch();

  const handleFilterChange = (newFilters: TMatchingFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setFilters((prev) => ({ ...prev, limit, page: 1 }));
  };

  const handleApprove = (id: string) => {
    approveMatch.mutate(id);
  };

  const handleReject = (id: string, reason: string) => {
    rejectMatch.mutate({ id, reason });
  };

  const handleReviewCV = (id: string, score: number, notes: string) => {
    reviewCV.mutate({ id, score, notes });
  };

  const handleOverrideMatch = (participantId: string, lowonganId: string) => {
    overrideMatch.mutate({ participantId, lowonganId });
  };

  if (matchingError || cvError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="text-red-800">
          Terjadi kesalahan saat memuat data. Silakan coba lagi.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Matching & CV
          </h1>
          <p className="text-gray-600">
            Kelola hasil matching peserta-lowongan dan review CV
          </p>
        </div>
        <button
          onClick={() => setShowOverrideModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          <Plus className="w-4 h-4" />
          <span>Manual Assignment</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('matching')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'matching'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Hasil Matching
            {matchingData && (
              <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                {matchingData.total}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('cv-review')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'cv-review'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Review CV
            {cvData && (
              <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                {cvData.filter((cv) => cv.status === 'pending').length}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'matching' && (
        <div className="space-y-6">
          <MatchingFilters
            filters={filters}
            onFilterChange={handleFilterChange}
          />

          {matchingLoading ? (
            <ListSkeleton />
          ) : matchingData ? (
            <MatchingTable
              data={matchingData}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ) : null}
        </div>
      )}

      {activeTab === 'cv-review' && (
        <div className="space-y-6">
          {cvLoading ? (
            <ListSkeleton />
          ) : cvData ? (
            <CVReviewTable data={cvData} onReview={handleReviewCV} />
          ) : null}
        </div>
      )}

      {/* Override Modal */}
      <MatchingOverride
        isOpen={showOverrideModal}
        onClose={() => setShowOverrideModal(false)}
        onAssign={handleOverrideMatch}
      />
    </div>
  );
}
