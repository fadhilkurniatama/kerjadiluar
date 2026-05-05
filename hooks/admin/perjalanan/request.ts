import { api } from '@/config/api/apiConfig';
import { TPerjalanan, TAsuransi, TPerjalananFilters, TAsuransiFilters } from './type';

export const getPerjalanan = async (filters?: TPerjalananFilters): Promise<{ data: TPerjalanan[]; total: number }> => {
  const res = await api.get('/admin/perjalanan', { params: filters });
  const { data, meta } = res.data;
  return { data: data ?? [], total: meta?.total ?? 0 };
};

export const getAsuransi = async (filters?: TAsuransiFilters): Promise<{ data: TAsuransi[]; total: number }> => {
  const res = await api.get('/admin/perjalanan/asuransi', { params: filters });
  const { data, meta } = res.data;
  return { data: data ?? [], total: meta?.total ?? 0 };
};

export const updatePerjalananStatus = async (
  id: string,
  status: 'planned' | 'booked' | 'departed' | 'arrived',
  ticketNumber?: string
): Promise<TPerjalanan> => {
  const res = await api.put(`/admin/perjalanan/${id}`, { status, ticketNumber });
  return res.data.data;
};

export const getPerjalananDetail = async (id: string): Promise<TPerjalanan | null> => {
  const res = await api.get(`/admin/perjalanan/${id}`);
  return res.data.data ?? null;
};
