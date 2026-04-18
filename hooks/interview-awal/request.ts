import { api } from '@/config/api/apiConfig';
import { TInterview, TInterviewFilters } from './type.d';

export async function getInterviews(filters?: TInterviewFilters): Promise<TInterview[]> {
  const res = await api.get('/interview-awal', { params: filters });
  return res.data.data;
}

export async function getInterviewById(id: string): Promise<TInterview | null> {
  const res = await api.get(`/interview-awal/${id}`);
  return res.data.data ?? null;
}

export async function confirmInterview(id: string): Promise<TInterview> {
  const res = await api.put(`/interview-awal/${id}`, { status: 'confirmed' });
  return res.data.data;
}
