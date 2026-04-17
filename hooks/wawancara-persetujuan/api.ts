import { api } from '@/config/api/apiConfig';
import { TWawancaraPersetujuanResponse, TWawancaraPersetujuanDetailResponse } from './type';

export const getWawancaraPersetujuanList = async (): Promise<TWawancaraPersetujuanResponse> => {
  const { data } = await api.get('/wawancara');
  return data;
};

export const getWawancaraPersetujuanDetail = async (id: string): Promise<TWawancaraPersetujuanDetailResponse> => {
  const { data } = await api.get(`/wawancara/${id}`);
  return data;
};

export const confirmWawancara = async (id: string, statusUser: 'approved' | 'declined'): Promise<TWawancaraPersetujuanDetailResponse> => {
  const { data } = await api.patch(`/wawancara/${id}`, { statusUser });
  return data;
};
