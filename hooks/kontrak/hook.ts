import { useQuery } from '@tanstack/react-query';
import { getKontrakProgram } from './request';

export function useKontrakProgram() {
  return useQuery({ queryKey: ['kontrak-program'], queryFn: getKontrakProgram });
}
