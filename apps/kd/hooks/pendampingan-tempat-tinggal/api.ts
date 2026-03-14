import { TPendampinganTempatTinggalResponse } from './type';
import { AkomodasiData as DUMMY_PENDAMPINGAN_TEMPAT_TINGGAL_DATA } from './constant';

// TODO: Replace with actual API endpoint
export const getPendampinganTempatTinggalList = async (): Promise<TPendampinganTempatTinggalResponse> => {
  // Uncomment below when API is ready:
  // const { data } = await api.get('/api/v1/pendampingan-tempat-tinggal');
  // return data;

  // Using dummy data for now:
  return {
    code: 200,
    status: 'success',
    message: 'Data retrieved successfully',
    data: DUMMY_PENDAMPINGAN_TEMPAT_TINGGAL_DATA as any,
  };
};
