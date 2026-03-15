import { api } from '../../config/api/apiConfig';
import { TProgramPersiapanResponse } from './type';
import { DUMMY_PROGRAM_PERSIAPAN as DUMMY_PROGRAM_PERSIAPAN_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getProgramPersiapanList = async (): Promise<TProgramPersiapanResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/program-persiapan');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_PROGRAM_PERSIAPAN_DATA as any,
  };
};
