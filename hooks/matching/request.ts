import { TMatch, TMatchFilters } from './type';
import { MOCK_MATCHES } from './constant';

export async function getMatches(filters?: TMatchFilters): Promise<TMatch[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_MATCHES];

      // Filter by search
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (match) =>
            match.lowonganTitle.toLowerCase().includes(searchLower) ||
            match.company.toLowerCase().includes(searchLower) ||
            match.position.toLowerCase().includes(searchLower)
        );
      }

      // Filter by status
      if (filters?.status) {
        filtered = filtered.filter((match) => match.status === filters.status);
      }

      // Filter by country
      if (filters?.country) {
        filtered = filtered.filter((match) => match.country === filters.country);
      }

      resolve(filtered);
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
