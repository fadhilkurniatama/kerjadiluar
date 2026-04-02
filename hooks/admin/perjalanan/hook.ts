import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getPerjalanan,
  getAsuransi,
  updatePerjalananStatus,
  getPerjalananDetail,
} from './request';
import { TPerjalananFilters, TAsuransiFilters } from './type';

export const usePerjalanan = (filters?: TPerjalananFilters) => {
  return useQuery({
    queryKey: ['perjalanan', filters],
    queryFn: () => getPerjalanan(filters),
  });
};

export const useAsuransi = (filters?: TAsuransiFilters) => {
  return useQuery({
    queryKey: ['asuransi', filters],
    queryFn: () => getAsuransi(filters),
  });
};

export const useUpdatePerjalananStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      ticketNumber,
    }: {
      id: string;
      status: 'planned' | 'booked' | 'departed' | 'arrived';
      ticketNumber?: string;
    }) => updatePerjalananStatus(id, status, ticketNumber),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['perjalanan'] });
    },
  });
};

export const usePerjalananDetail = (id: string) => {
  return useQuery({
    queryKey: ['perjalanan', id],
    queryFn: () => getPerjalananDetail(id),
    enabled: !!id,
  });
};
