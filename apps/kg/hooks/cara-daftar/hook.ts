import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TCaraDaftarResponse } from './type';
import { getCaraDaftarList } from './api';

export const useCaraDaftarList = (): UseQueryResult<TCaraDaftarResponse> =>
  useQuery({
    queryKey: ['get-cara-daftar'],
    queryFn: async () => await getCaraDaftarList(),
  });
