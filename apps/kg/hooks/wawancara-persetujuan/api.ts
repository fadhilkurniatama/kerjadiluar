import { TWawancaraPersetujuanResponse } from './type';
import { WAWANCARA_DATA as DUMMY_WAWANCARA_PERSETUJUAN_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getWawancaraPersetujuanList = async (): Promise<TWawancaraPersetujuanResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/wawancara-persetujuan');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_WAWANCARA_PERSETUJUAN_DATA as any,
  };
};
