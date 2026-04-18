import { useQuery } from '@tanstack/react-query';
import { getAuditLogs } from './request';
import { TAuditLogFilters } from './type.d';

export function useAuditLogs(filters?: TAuditLogFilters) {
  return useQuery({
    queryKey: ['admin-audit-logs', filters],
    queryFn: () => getAuditLogs(filters),
    staleTime: 60 * 1000,
  });
}
