import { api } from '../../config/api/apiConfig';
import { TVisaIzinTinggalResponse } from './type';
import { VISA_DATA as DUMMY_VISA_IZIN_TINGGAL_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getVisaIzinTinggalList = async (): Promise<TVisaIzinTinggalResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/visa-izin-tinggal');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_VISA_IZIN_TINGGAL_DATA as any,
  };
};
