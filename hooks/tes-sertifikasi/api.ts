import { api } from '../../config/api/apiConfig';
import { TTesSertifikasiResponse } from './type';

export const getTesSertifikasiList = async (): Promise<TTesSertifikasiResponse> => {
  const { data } = await api.get('/tes-sertifikasi');
  return data;
};
