import { api } from '@/config/api/apiConfig';
import { TInterview, TInterviewFilters } from './type.d';

export async function getInterviews(filters?: TInterviewFilters): Promise<TInterview[]> {
  const params = new URLSearchParams();
  if (filters?.search) params.set('search', filters.search);
  if (filters?.status) params.set('status', filters.status);
  if (filters?.result) params.set('result', filters.result);
  if (filters?.type) params.set('type', filters.type);

  const res = await api.get(`/interview-awal?${params.toString()}`);
  return res.data.data;
}

export async function getInterviewById(id: string): Promise<TInterview | null> {
  const res = await api.get(`/interview-awal/${id}`);
  return res.data.data;
}

export async function confirmInterview(id: string): Promise<TInterview> {
  const res = await api.post(`/interview-awal/${id}/confirm`);
  return res.data.data;
}
