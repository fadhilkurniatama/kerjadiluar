import { api } from '@/config/api/apiConfig';
import { TMatch, TMatchFilters } from './type';

export async function getMatches(filters?: TMatchFilters): Promise<TMatch[]> {
  const res = await api.get('/matching', { params: filters });
  return res.data.data;
}

export async function getMatchById(id: string): Promise<TMatch | null> {
  const res = await api.get(`/matching/${id}`);
  return res.data.data ?? null;
}
