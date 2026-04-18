import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMatchings, getMatchingById, reviewMatching, assignMatching } from './request';
import { TMatchingFilters, TCvReviewForm } from './type.d';

export function useMatchings(filters?: TMatchingFilters) {
  return useQuery({
    queryKey: ['admin-matching', filters],
    queryFn: () => getMatchings(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useMatchingDetail(id: string) {
  return useQuery({
    queryKey: ['admin-matching', id],
    queryFn: () => getMatchingById(id),
    enabled: !!id,
  });
}

export function useReviewMatching() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: string; form: TCvReviewForm }) =>
      reviewMatching(id, form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-matching'] });
    },
  });
}

export function useAssignMatching() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      participantId,
      lowonganId,
    }: {
      participantId: string;
      lowonganId: string;
    }) => assignMatching(participantId, lowonganId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-matching'] });
    },
  });
}
