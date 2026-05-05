import { api } from '@/config/api/apiConfig';
import {
  TPembiayaanSkema,
  TPembiayaanPengajuan,
  TPembiayaanSkemaForm,
  TPengajuanFilters,
} from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getSkema(): Promise<TPembiayaanSkema[]> {
  const res = await api.get('/admin/pembiayaan/skema');
  return res.data.data;
}

export async function createSkema(data: TPembiayaanSkemaForm): Promise<TPembiayaanSkema> {
  const res = await api.post('/admin/pembiayaan/skema', data);
  return res.data.data;
}

export async function updateSkema(id: string, data: TPembiayaanSkemaForm): Promise<TPembiayaanSkema> {
  const res = await api.put(`/admin/pembiayaan/skema/${id}`, data);
  return res.data.data;
}

export async function deleteSkema(id: string): Promise<void> {
  await api.delete(`/admin/pembiayaan/skema/${id}`);
}

export async function getPengajuan(filters?: TPengajuanFilters): Promise<PaginatedResponse<TPembiayaanPengajuan>> {
  const res = await api.get('/admin/pembiayaan', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function approvePengajuan(id: string, notes?: string): Promise<void> {
  await api.put(`/admin/pembiayaan/${id}`, { status: 'approved', notes });
}

export async function rejectPengajuan(id: string, notes: string): Promise<void> {
  await api.put(`/admin/pembiayaan/${id}`, { status: 'rejected', notes });
}
