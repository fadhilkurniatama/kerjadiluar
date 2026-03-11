import { api } from '../../config/api/apiConfig';
import { TRekrutmenKerjasamaResponse } from './type';
import { DUMMY_REKRUTMEN_KERJASAMA_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getRekrutmenKerjasamaList = async (): Promise<TRekrutmenKerjasamaResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/rekrutmen-kerjasama');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_REKRUTMEN_KERJASAMA_DATA,
  };
};
