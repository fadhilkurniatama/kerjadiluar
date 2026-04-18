import { useQuery } from '@tanstack/react-query';
import { getKontrakKerja } from './request';

export function useKontrakKerja() {
  return useQuery({ queryKey: ['kontrak-kerja'], queryFn: getKontrakKerja });
}
