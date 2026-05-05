import { api } from '@/config/api/apiConfig';
import { TAkomodasi, TAkomodasiFilters, TAkomodasiForm } from './type';

export const getAkomodasi = async (filters?: TAkomodasiFilters): Promise<{ data: TAkomodasi[]; total: number }> => {
  const res = await api.get('/admin/akomodasi', { params: filters });
  const { data, meta } = res.data;
  return { data: data ?? [], total: meta?.total ?? 0 };
};

export const getAkomodasiById = async (id: string): Promise<TAkomodasi | null> => {
  const res = await api.get(`/admin/akomodasi/${id}`);
  return res.data.data ?? null;
};

export const createAkomodasi = async (data: TAkomodasiForm): Promise<TAkomodasi> => {
  const res = await api.post('/admin/akomodasi', data);
  return res.data.data;
};

export const updateAkomodasi = async (id: string, data: Partial<TAkomodasiForm>): Promise<TAkomodasi> => {
  const res = await api.put(`/admin/akomodasi/${id}`, data);
  return res.data.data;
};

export const deleteAkomodasi = async (id: string): Promise<void> => {
  await api.delete(`/admin/akomodasi/${id}`);
};
