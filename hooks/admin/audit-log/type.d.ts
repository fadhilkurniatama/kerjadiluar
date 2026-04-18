export type TAuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'APPROVE' | 'REJECT' | 'LOGIN' | 'ASSIGN';

export type TAuditLog = {
  id: string;
  adminId: string;
  adminName: string;
  action: TAuditAction;
  target: string;
  detail: string;
  createdAt: string;
};

export type TAuditLogFilters = {
  adminName?: string;
  action?: TAuditAction;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
};
