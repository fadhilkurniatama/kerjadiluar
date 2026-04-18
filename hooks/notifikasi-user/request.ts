import { api } from '@/config/api/apiConfig';
import { TNotifikasi } from './type.d';

export async function getNotifikasi(): Promise<TNotifikasi[]> {
  const res = await api.get('/notifikasi');
  return res.data.data;
}

export async function markAsRead(id: string): Promise<void> {
  await api.put(`/notifikasi/${id}`);
}

export async function markAllAsRead(): Promise<void> {
  await api.put('/notifikasi/mark-all');
}
