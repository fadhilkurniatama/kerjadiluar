import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getParticipants,
  getParticipantById,
  updateParticipantStatus,
  verifyDocument,
} from './request';
import { TParticipantFilters } from './type.d';
import { PipelineStep } from '../../types/pipeline';
import { DocumentStatus } from '../../types/common';

export function useParticipants(filters?: TParticipantFilters) {
  return useQuery({
    queryKey: ['admin-peserta', filters],
    queryFn: () => getParticipants(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useParticipantDetail(id: string) {
  return useQuery({
    queryKey: ['admin-peserta', id],
    queryFn: () => getParticipantById(id),
    enabled: !!id,
  });
}

export function useUpdateStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      newStage,
      reason,
    }: {
      id: string;
      newStage: PipelineStep;
      reason?: string;
    }) => updateParticipantStatus(id, newStage, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-peserta'] });
    },
  });
}

export function useVerifyDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      docId,
      status,
      notes,
    }: {
      docId: string;
      status: DocumentStatus;
      notes?: string;
    }) => verifyDocument(docId, status, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-peserta'] });
    },
  });
}
