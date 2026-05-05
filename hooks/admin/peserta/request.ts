import { api } from '@/config/api/apiConfig';
import { TParticipant, TParticipantFilters } from './type.d';
import { PaginatedResponse, DocumentStatus } from '@/types/common';
import { PipelineStep } from '@/types/pipeline';

export async function getParticipants(filters?: TParticipantFilters): Promise<PaginatedResponse<TParticipant>> {
  const res = await api.get('/admin/peserta', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getParticipantById(id: string): Promise<TParticipant | null> {
  const res = await api.get(`/admin/peserta/${id}`);
  return res.data.data ?? null;
}

export async function updateParticipantStatus(id: string, newStage: PipelineStep, reason?: string): Promise<void> {
  await api.put(`/admin/peserta/${id}`, { stage: newStage, reason });
}

export async function verifyDocument(docId: string, status: DocumentStatus, notes?: string): Promise<void> {
  await api.put(`/admin/peserta/dokumen/${docId}`, { status, notes });
}
