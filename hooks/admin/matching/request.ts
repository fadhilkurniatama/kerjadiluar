import { MOCK_MATCHINGS } from './constant';
import { TMatching, TMatchingFilters, TCvReviewForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getMatchings(
  filters?: TMatchingFilters
): Promise<PaginatedResponse<TMatching>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_MATCHINGS];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (m) =>
            m.participantName.toLowerCase().includes(q) ||
            m.lowonganTitle.toLowerCase().includes(q) ||
            m.company.toLowerCase().includes(q)
        );
      }
      if (filters?.status) {
        filtered = filtered.filter((m) => m.status === filters.status);
      }
      if (filters?.country) {
        filtered = filtered.filter((m) => m.country === filters.country);
      }
      if (filters?.minScore !== undefined) {
        filtered = filtered.filter((m) => m.score >= (filters.minScore ?? 0));
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const paged = filtered.slice(start, start + limit);

      resolve({
        data: paged,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function getMatchingById(id: string): Promise<TMatching | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_MATCHINGS.find((m) => m.id === id) || null);
    }, 500);
  });
}

export async function reviewMatching(
  id: string,
  form: TCvReviewForm
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Review matching ${id}:`, form);
      resolve();
    }, 500);
  });
}

export async function assignMatching(
  participantId: string,
  lowonganId: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Assign participant ${participantId} to lowongan ${lowonganId}`);
      resolve();
    }, 500);
  });
}
