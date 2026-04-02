import { useQuery } from '@tanstack/react-query';
import { getMatches, getMatchById } from './request';
import { TMatchFilters } from './type';

export const useMatches = (filters?: TMatchFilters) => {
  return useQuery({
    queryKey: ['matches', filters],
    queryFn: () => getMatches(filters),
  });
};

export const useMatchDetail = (id: string) => {
  return useQuery({
    queryKey: ['match', id],
    queryFn: () => getMatchById(id),
    enabled: !!id,
  });
};
