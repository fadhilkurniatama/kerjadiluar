import { useQuery } from '@tanstack/react-query';
import { getSertifikat } from './request';
import { TSertifikatTipe } from './type.d';

export function useSertifikat(tipe?: TSertifikatTipe) {
  return useQuery({ queryKey: ['sertifikat', tipe ?? 'all'], queryFn: () => getSertifikat(tipe) });
}
