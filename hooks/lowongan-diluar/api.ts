import { api } from '@/config/api/apiConfig';
import { TLowonganDiluarResponse, TLowonganDiluarDetailResponse } from './type';

export const getLowonganDiluarList = async (params?: {
  search?: string;
  negara?: string;
  tipe_kontrak?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<TLowonganDiluarResponse> => {
  const { data } = await api.get('/lowongan', { params });
  return data;
};

export const getLowonganDiluarDetail = async (id: string): Promise<TLowonganDiluarDetailResponse> => {
  const { data } = await api.get(`/lowongan/${id}`);
  return data;
};

// Lamaran API
export const submitLamaran = async (data: {
  lowonganId: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  cvFileName: string;
  portfolioLink?: string;
  suratLamaranFileName?: string;
  suratLamaranLink?: string;
}): Promise<any> => {
  const { data: response } = await api.post('/lamaran', data);
  return response;
};

export const getLamaranList = async (): Promise<any> => {
  const { data } = await api.get('/lamaran');
  return data;
};

export const getLamaranDetail = async (id: string): Promise<any> => {
  const { data } = await api.get(`/lamaran/${id}`);
  return data;
};
