import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getEmergencyContacts,
  getEmergencyReports,
  getEmergencyReportById,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact,
  updateReportStatus,
} from './request';
import {
  TEmergencyFilters,
  TReportFilters,
  TEmergencyContactForm,
} from './type';

export function useEmergencyContacts(filters?: TEmergencyFilters) {
  return useQuery({
    queryKey: ['emergency-contacts', filters],
    queryFn: () => getEmergencyContacts(filters),
    staleTime: 5 * 60 * 1000,
  });
}

export function useEmergencyReports(filters?: TReportFilters) {
  return useQuery({
    queryKey: ['emergency-reports', filters],
    queryFn: () => getEmergencyReports(filters),
    staleTime: 5 * 60 * 1000,
  });
}

export function useEmergencyReportDetail(id: string) {
  return useQuery({
    queryKey: ['emergency-report-detail', id],
    queryFn: () => getEmergencyReportById(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });
}

// Alias for consistency with module usage
export const useEmergencyReportById = useEmergencyReportDetail;

export function useCreateEmergencyContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEmergencyContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emergency-contacts'] });
    },
  });
}

export function useUpdateEmergencyContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TEmergencyContactForm }) =>
      updateEmergencyContact(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emergency-contacts'] });
    },
  });
}

export function useDeleteEmergencyContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEmergencyContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emergency-contacts'] });
    },
  });
}

export function useUpdateReportStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
      handlingNotes,
    }: {
      id: string;
      status: 'reported' | 'in-progress' | 'resolved';
      handlingNotes?: string;
    }) => updateReportStatus(id, status, handlingNotes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emergency-reports'] });
      queryClient.invalidateQueries({ queryKey: ['emergency-report-detail'] });
    },
  });
}

// Alias for consistency with module usage
export const useUpdateEmergencyReportStatus = useUpdateReportStatus;
