import { api } from '@/config/api/apiConfig';
import { TMatching, TMatchingFilters, TCvReviewForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getMatchings(filters?: TMatchingFilters): Promise<PaginatedResponse<TMatching>> {
  const res = await api.get('/admin/matching', { params: filters });
  return res.data;
}

export async function getMatchingById(id: string): Promise<TMatching | null> {
  const res = await api.get(`/admin/matching/${id}`);
  return res.data.data ?? null;
}

export async function reviewMatching(id: string, form: TCvReviewForm): Promise<void> {
  await api.put(`/admin/matching/${id}`, form);
}

export async function assignMatching(participantId: string, lowonganId: string): Promise<void> {
  await api.post('/admin/matching', { userId: participantId, lowonganId });
}
