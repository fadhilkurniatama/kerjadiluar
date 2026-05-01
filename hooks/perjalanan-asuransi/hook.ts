import { useQuery } from '@tanstack/react-query';
import { getPaketAsuransiList, getPerjalananList } from './api';

export const usePaketAsuransiList = () =>
  useQuery({
    queryKey: ['get-paket-asuransi'],
    queryFn: getPaketAsuransiList,
  });

export const usePerjalananList = () =>
  useQuery({
    queryKey: ['get-perjalanan-list'],
    queryFn: getPerjalananList,
  });
