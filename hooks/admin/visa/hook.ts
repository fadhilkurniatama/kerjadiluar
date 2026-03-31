import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getVisaTypes,
  getVisaTypeById,
  createVisaType,
  updateVisaType,
  deleteVisaType,
  getVisaApplications,
  getVisaApplicationById,
  updateApplicationStatus,
  updateDocumentStatus,
  getVisaStats,
} from './request';
import { TVisaFilters, TVisaTypeForm } from './type';

// Visa Types
export const useVisaTypes = () => {
  return useQuery({
    queryKey: ['visa-types'],
    queryFn: getVisaTypes,
  });
};

export const useVisaTypeById = (id: string) => {
  return useQuery({
    queryKey: ['visa-type', id],
    queryFn: () => getVisaTypeById(id),
    enabled: !!id,
  });
};

export const useCreateVisaType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TVisaTypeForm) => createVisaType(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visa-types'] });
    },
  });
};

export const useUpdateVisaType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TVisaTypeForm> }) =>
      updateVisaType(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visa-types'] });
    },
  });
};

export const useDeleteVisaType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteVisaType(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visa-types'] });
    },
  });
};

// Visa Applications
export const useVisaApplications = (filters?: TVisaFilters) => {
  return useQuery({
    queryKey: ['visa-applications', filters],
    queryFn: () => getVisaApplications(filters),
  });
};

export const useVisaApplicationDetail = (id: string) => {
  return useQuery({
    queryKey: ['visa-application', id],
    queryFn: () => getVisaApplicationById(id),
    enabled: !!id,
  });
};

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      notes,
    }: {
      id: string;
      status: 'pending' | 'in-process' | 'approved' | 'rejected';
      notes?: string;
    }) => updateApplicationStatus(id, status, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visa-applications'] });
      queryClient.invalidateQueries({ queryKey: ['visa-application'] });
      queryClient.invalidateQueries({ queryKey: ['visa-stats'] });
    },
  });
};

export const useUpdateDocumentStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      applicationId,
      documentId,
      status,
      notes,
    }: {
      applicationId: string;
      documentId: string;
      status: 'pending' | 'approved' | 'rejected';
      notes?: string;
    }) => updateDocumentStatus(applicationId, documentId, status, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visa-application'] });
    },
  });
};

// Visa Statistics
export const useVisaStats = () => {
  return useQuery({
    queryKey: ['visa-stats'],
    queryFn: getVisaStats,
  });
};
