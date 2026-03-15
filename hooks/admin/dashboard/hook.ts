import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from './request';

export function useDashboard() {
  return useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: getDashboardData,
    staleTime: 5 * 60 * 1000,
  });
}
