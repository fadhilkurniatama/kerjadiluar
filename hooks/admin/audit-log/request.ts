import { api } from '@/config/api/apiConfig';
import { TAuditLog, TAuditLogFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getAuditLogs(filters?: TAuditLogFilters): Promise<PaginatedResponse<TAuditLog>> {
  const res = await api.get('/admin/audit-log', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}
