import { api } from '@/config/api/apiConfig';
import { TDashboardData } from './type.d';

export async function getDashboardData(): Promise<TDashboardData> {
  const res = await api.get('/admin/dashboard');
  return res.data.data;
}
