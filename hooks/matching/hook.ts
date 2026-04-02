import { useQuery } from '@tanstack/react-query';
import { TMatchFilters } from './type';
import { getMatches, getMatchById } from './request';

export function useMatches(filters?: TMatchFilters) {
  return useQuery({
    queryKey: ['matches', filters],
    queryFn: () => getMatches(filters),
  });
}

export function useMatchDetail(id: string) {
  return useQuery({
    queryKey: ['match', id],
    queryFn: () => getMatchById(id),
    enabled: !!id,
  });
}
