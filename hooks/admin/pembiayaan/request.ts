import { api } from '@/config/api/apiConfig';
import {
  TPembiayaanSkema,
  TPembiayaanPengajuan,
  TPembiayaanSkemaForm,
  TPengajuanFilters,
} from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getSkema(): Promise<TPembiayaanSkema[]> {
  const res = await api.get('/pembiayaan/skema');
  return res.data.data;
}

export async function createSkema(data: TPembiayaanSkemaForm): Promise<TPembiayaanSkema> {
  const res = await api.post('/pembiayaan/skema', data);
  return res.data.data;
}

export async function updateSkema(id: string, data: TPembiayaanSkemaForm): Promise<TPembiayaanSkema> {
  const res = await api.put(`/pembiayaan/skema/${id}`, data);
  return res.data.data;
}

export async function deleteSkema(id: string): Promise<void> {
  await api.delete(`/pembiayaan/skema/${id}`);
}

export async function getPengajuan(filters?: TPengajuanFilters): Promise<PaginatedResponse<TPembiayaanPengajuan>> {
  const res = await api.get('/pembiayaan', { params: filters });
  return res.data;
}

export async function approvePengajuan(id: string, notes?: string): Promise<void> {
  await api.put(`/pembiayaan/${id}`, { status: 'approved', notes });
}

export async function rejectPengajuan(id: string, notes: string): Promise<void> {
  await api.put(`/pembiayaan/${id}`, { status: 'rejected', notes });
}
