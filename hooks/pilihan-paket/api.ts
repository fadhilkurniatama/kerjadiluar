import { api } from '../../config/api/apiConfig';
import { TPilihanPaketResponse } from './type';
import { PaketPricingData as DUMMY_PILIHAN_PAKET_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getPilihanPaketList = async (): Promise<TPilihanPaketResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/pilihan-paket');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_PILIHAN_PAKET_DATA as any,
  };
};
