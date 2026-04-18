import { api } from '@/config/api/apiConfig';
import { TAuditLog, TAuditLogFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getAuditLogs(filters?: TAuditLogFilters): Promise<PaginatedResponse<TAuditLog>> {
  const res = await api.get('/admin/audit-log', { params: filters });
  return res.data;
}
