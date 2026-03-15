import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TPendampinganTempatTinggalResponse } from './type';
import { getPendampinganTempatTinggalList } from './api';

export const usePendampinganTempatTinggalList = (): UseQueryResult<TPendampinganTempatTinggalResponse> =>
  useQuery({
    queryKey: ['get-pendampingan-tempat-tinggal'],
    queryFn: async () => await getPendampinganTempatTinggalList(),
  });
