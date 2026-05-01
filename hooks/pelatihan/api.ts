import { api } from '../../config/api/apiConfig';
import { TPelatihanResponse } from './type';

export const getPelatihanList = async (): Promise<TPelatihanResponse> => {
  const { data } = await api.get('/pelatihan');
  return data;
};

export const getPelatihanDetail = async (id: string): Promise<{ code: number; status: string; data: import('./type').Pelatihan }> => {
  const { data } = await api.get(`/pelatihan/${id}`);
  return data;
};
