import { api } from '../../config/api/apiConfig';
import { TPelatihanResponse } from './type';
import { DUMMY_PELATIHAN as DUMMY_PELATIHAN_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getPelatihanList = async (): Promise<TPelatihanResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/pelatihan');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_PELATIHAN_DATA as any,
  };
};
