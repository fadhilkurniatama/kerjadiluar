import { useQuery } from '@tanstack/react-query';
import { getModulPembekalan, getChecklist } from './request';

export function useModulPembekalan() {
  return useQuery({ queryKey: ['pembekalan', 'modul'], queryFn: getModulPembekalan });
}

export function useChecklist() {
  return useQuery({ queryKey: ['pembekalan', 'checklist'], queryFn: getChecklist });
}
