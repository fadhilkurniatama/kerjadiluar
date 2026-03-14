import { TTesSertifikasiResponse } from './type';
import { DUMMY_TES_SERTIFIKASI_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getTesSertifikasiList = async (): Promise<TTesSertifikasiResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/tes-sertifikasi');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_TES_SERTIFIKASI_DATA,
  };
};
