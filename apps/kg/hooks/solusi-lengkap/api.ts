import { api } from '../../config/api/apiConfig';
import { TSolusiLengkapResponse } from './type';
import { SOLUSI_LENGKAP_DATA as DUMMY_SOLUSI_LENGKAP_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getSolusiLengkapList = async (): Promise<TSolusiLengkapResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/solusi-lengkap');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_SOLUSI_LENGKAP_DATA as any,
  };
};
