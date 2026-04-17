import { api } from '../../config/api/apiConfig';
import { TProgramPersiapanResponse, TProgramPersiapanDetailResponse, TDaftarProgramPayload, TPendaftaranProgramResponse } from './type';

export const getProgramPersiapanList = async (): Promise<TProgramPersiapanResponse> => {
  const { data } = await api.get('/program-persiapan');
  return data;
};

export const getProgramPersiapanDetail = async (id: string): Promise<TProgramPersiapanDetailResponse> => {
  const { data } = await api.get(`/program-persiapan/${id}`);
  return data;
};

export const daftarProgram = async (payload: TDaftarProgramPayload): Promise<any> => {
  const { data } = await api.post('/program-persiapan/daftar', payload);
  return data;
};

export const getStudiKu = async (): Promise<TPendaftaranProgramResponse> => {
  const { data } = await api.get('/studi-ku');
  return data;
};
