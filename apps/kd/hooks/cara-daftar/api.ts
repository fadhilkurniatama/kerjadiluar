import { TCaraDaftarResponse } from './type';
import { CaraDaftarSteps as DUMMY_CARA_DAFTAR_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getCaraDaftarList = async (): Promise<TCaraDaftarResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/cara-daftar');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_CARA_DAFTAR_DATA as any,
  };
};
