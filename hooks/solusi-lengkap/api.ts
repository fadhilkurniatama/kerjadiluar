import { api } from '../../config/api/apiConfig';
import { TSolusiLengkapResponse } from './type';

export const getSolusiLengkapList = async (): Promise<TSolusiLengkapResponse> => {
  const { data } = await api.get('/admin/konten/solusi');
  return data;
};
