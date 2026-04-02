import { TMatch, TMatchFilters } from './type';
import { MOCK_MATCHES } from './constant';

export async function getMatches(filters?: TMatchFilters): Promise<TMatch[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_MATCHES];

      // Apply search filter
      if (filters?.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (match) =>
            match.lowonganTitle.toLowerCase().includes(search) ||
            match.company.toLowerCase().includes(search) ||
            match.position.toLowerCase().includes(search)
        );
      }

      // Apply status filter
      if (filters?.status) {
        filtered = filtered.filter((match) => match.status === filters.status);
      }

      // Apply country filter
      if (filters?.country) {
        filtered = filtered.filter((match) => match.country === filters.country);
      }

      // Sort by match score descending
      filtered.sort((a, b) => b.matchScore - a.matchScore);

      // Apply pagination
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginated = filtered.slice(start, end);

      resolve(paginated);
    }, 500);
  });
}

export async function getMatchById(id: string): Promise<TMatch | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const match = MOCK_MATCHES.find((m) => m.id === id);
      resolve(match || null);
    }, 500);
  });
}
