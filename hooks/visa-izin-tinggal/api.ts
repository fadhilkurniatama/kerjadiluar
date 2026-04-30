import { api } from '../../config/api/apiConfig';
import { TVisaIzinTinggalResponse } from './type';

export const getVisaIzinTinggalList = async (): Promise<TVisaIzinTinggalResponse> => {
  const { data } = await api.get('/visa');
  return data;
};
