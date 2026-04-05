'use client';

import { useState } from 'react';
import { useMatches, TMatchFilters } from '@/hooks/matching';
import MatchingHero from './components/matching-hero';
import MatchingFilters from './components/matching-filters';
import MatchingCard from './components/matching-card';
import MatchingCardSkeleton from './components/matching-card-skeleton';
import EmptyState from './components/empty-state';

export default function MatchingModule() {
  const [filters, setFilters] = useState<TMatchFilters>({});
  const { data: matches, isLoading } = useMatches(filters);

  return (
    <div className="min-h-screen bg-[#FCF9F2] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MatchingHero />
        <MatchingFilters filters={filters} onFilterChange={setFilters} />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <MatchingCardSkeleton key={i} />
            ))}
          </div>
        ) : matches && matches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <MatchingCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}
