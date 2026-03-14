import { api } from '../../config/api/apiConfig';
import { TLowonganDiluarResponse } from './type';
import { DUMMY_LOWONGAN_DILUAR as DUMMY_LOWONGAN_DILUAR_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getLowonganDiluarList = async (): Promise<TLowonganDiluarResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/lowongan-diluar');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_LOWONGAN_DILUAR_DATA as any,
  };
};
