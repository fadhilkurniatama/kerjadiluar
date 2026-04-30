import { api } from '../../config/api/apiConfig';
import { TPendampinganTempatTinggalResponse } from './type';

export const getPendampinganTempatTinggalList = async (): Promise<TPendampinganTempatTinggalResponse> => {
  const { data } = await api.get('/akomodasi');
  return data;
};
