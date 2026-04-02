import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getMatchingResults,
  getCVReviews,
  approveMatch,
  rejectMatch,
  reviewCV,
  overrideMatch,
} from './request';
import { TMatchingFilters } from './type';

export function useMatchingResults(filters?: TMatchingFilters) {
  return useQuery({
    queryKey: ['matching-results', filters],
    queryFn: () => getMatchingResults(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useCVReviews() {
  return useQuery({
    queryKey: ['cv-reviews'],
    queryFn: getCVReviews,
    staleTime: 5 * 60 * 1000,
  });
}

export function useApproveMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveMatch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matching-results'] });
    },
  });
}

export function useRejectMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      rejectMatch(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matching-results'] });
    },
  });
}

export function useReviewCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      score,
      notes,
    }: {
      id: string;
      score: number;
      notes: string;
    }) => reviewCV(id, score, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cv-reviews'] });
    },
  });
}

export function useOverrideMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      participantId,
      lowonganId,
    }: {
      participantId: string;
      lowonganId: string;
    }) => overrideMatch(participantId, lowonganId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matching-results'] });
    },
  });
}
