import { api } from '@/config/api/apiConfig';
import { TTicket, TTicketFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getTickets(filters?: TTicketFilters): Promise<PaginatedResponse<TTicket>> {
  const res = await api.get('/admin/bantuan-darurat', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getTicketById(id: string): Promise<TTicket | null> {
  const res = await api.get(`/admin/bantuan-darurat/${id}`);
  return res.data.data ?? null;
}

export async function resolveTicket(id: string): Promise<void> {
  await api.put(`/admin/bantuan-darurat/${id}`, { status: 'resolved' });
}
