import { api } from '@/config/api/apiConfig';
import { TRepatriasi, TRepatirasFilters, TRepatirasStatus, TExitInterview, TAlumni } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getRepatriasi(filters?: TRepatirasFilters): Promise<PaginatedResponse<TRepatriasi>> {
  const res = await api.get('/admin/repatriasi', { params: filters });
  return res.data;
}

export async function updateRepatirasStatus(id: string, status: TRepatirasStatus, ticketInfo?: string): Promise<void> {
  await api.put(`/admin/repatriasi/${id}`, { status, ticketInfo });
}

export async function getExitInterviews(): Promise<TExitInterview[]> {
  const res = await api.get('/admin/repatriasi', { params: { tipe: 'exit-interview' } });
  return res.data.data;
}

export async function getAlumni(): Promise<TAlumni[]> {
  const res = await api.get('/admin/repatriasi', { params: { tipe: 'alumni' } });
  return res.data.data;
}
