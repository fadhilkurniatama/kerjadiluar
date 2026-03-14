import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TVisaIzinTinggalResponse } from './type';
import { getVisaIzinTinggalList } from './api';

export const useVisaIzinTinggalList = (): UseQueryResult<TVisaIzinTinggalResponse> =>
  useQuery({
    queryKey: ['get-visa-izin-tinggal'],
    queryFn: async () => await getVisaIzinTinggalList(),
  });
