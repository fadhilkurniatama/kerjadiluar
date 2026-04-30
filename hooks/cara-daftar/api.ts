import { api } from '../../config/api/apiConfig';
import { TCaraDaftarResponse } from './type';

export const getCaraDaftarList = async (): Promise<TCaraDaftarResponse> => {
  const { data } = await api.get('/admin/konten/cara-kerja');
  return data;
};
