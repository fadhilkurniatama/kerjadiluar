import { MOCK_AUDIT_LOGS } from './constant';
import { TAuditLog, TAuditLogFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getAuditLogs(filters?: TAuditLogFilters): Promise<PaginatedResponse<TAuditLog>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_AUDIT_LOGS];
      if (filters?.adminName) {
        const q = filters.adminName.toLowerCase();
        filtered = filtered.filter((l) => l.adminName.toLowerCase().includes(q));
      }
      if (filters?.action) filtered = filtered.filter((l) => l.action === filters.action);
      if (filters?.dateFrom) filtered = filtered.filter((l) => l.createdAt >= filters.dateFrom!);
      if (filters?.dateTo) filtered = filtered.filter((l) => l.createdAt <= filters.dateTo! + 'T23:59:59Z');

      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const start = (page - 1) * limit;
      resolve({ data: filtered.slice(start, start + limit), total: filtered.length, page, limit, totalPages: Math.ceil(filtered.length / limit) });
    }, 500);
  });
}
