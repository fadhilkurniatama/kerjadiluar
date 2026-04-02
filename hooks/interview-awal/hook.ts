import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getInterviews, getInterviewById, confirmInterview } from './request';
import { TInterviewFilters } from './type.d';

export function useInterviews(filters?: TInterviewFilters) {
  return useQuery({
    queryKey: ['interview-awal', filters],
    queryFn: () => getInterviews(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useInterviewDetail(id: string) {
  return useQuery({
    queryKey: ['interview-awal', id],
    queryFn: () => getInterviewById(id),
    enabled: !!id,
  });
}

export function useConfirmInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => confirmInterview(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interview-awal'] });
    },
  });
}
