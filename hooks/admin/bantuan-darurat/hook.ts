import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTickets, getTicketById, resolveTicket } from './request';
import { TTicketFilters } from './type.d';

export function useTickets(filters?: TTicketFilters) {
  return useQuery({
    queryKey: ['admin-bantuan-darurat', filters],
    queryFn: () => getTickets(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useTicketDetail(id: string) {
  return useQuery({
    queryKey: ['admin-bantuan-darurat', id],
    queryFn: () => getTicketById(id),
    enabled: !!id,
  });
}

export function useResolveTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => resolveTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-bantuan-darurat'] });
    },
  });
}
