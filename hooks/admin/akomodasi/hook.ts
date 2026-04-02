import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAkomodasi,
  getAkomodasiById,
  createAkomodasi,
  updateAkomodasi,
  deleteAkomodasi,
} from './request';
import { TAkomodasiFilters, TAkomodasiForm } from './type';

export const useAkomodasi = (filters?: TAkomodasiFilters) => {
  return useQuery({
    queryKey: ['akomodasi', filters],
    queryFn: () => getAkomodasi(filters),
  });
};

export const useAkomodasiById = (id: string) => {
  return useQuery({
    queryKey: ['akomodasi', id],
    queryFn: () => getAkomodasiById(id),
    enabled: !!id,
  });
};

export const useCreateAkomodasi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TAkomodasiForm) => createAkomodasi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['akomodasi'] });
    },
  });
};

export const useUpdateAkomodasi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TAkomodasiForm> }) =>
      updateAkomodasi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['akomodasi'] });
    },
  });
};

export const useDeleteAkomodasi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAkomodasi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['akomodasi'] });
    },
  });
};
