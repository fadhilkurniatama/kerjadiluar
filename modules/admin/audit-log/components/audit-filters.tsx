'use client';

import { TAuditLogFilters, TAuditAction } from '@/hooks/admin/audit-log/type.d';

const ACTIONS: TAuditAction[] = ['CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'REJECT', 'LOGIN', 'ASSIGN'];

type Props = {
  filters: TAuditLogFilters;
  onFilterChange: (f: TAuditLogFilters) => void;
};

export default function AuditFilters({ filters, onFilterChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <input
        type="text"
        placeholder="Filter berdasarkan nama admin..."
        value={filters.adminName || ''}
        onChange={(e) => onFilterChange({ ...filters, adminName: e.target.value || undefined, page: 1 })}
        className="h-10 w-56 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
      />
      <select
        value={filters.action || ''}
        onChange={(e) => onFilterChange({ ...filters, action: (e.target.value as TAuditAction) || undefined, page: 1 })}
        className="h-10 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
      >
        <option value="">Semua Aksi</option>
        {ACTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
      </select>
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-500">Dari</label>
        <input
          type="date"
          value={filters.dateFrom || ''}
          onChange={(e) => onFilterChange({ ...filters, dateFrom: e.target.value || undefined, page: 1 })}
          className="h-10 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        />
        <label className="text-sm text-gray-500">Sampai</label>
        <input
          type="date"
          value={filters.dateTo || ''}
          onChange={(e) => onFilterChange({ ...filters, dateTo: e.target.value || undefined, page: 1 })}
          className="h-10 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        />
      </div>
    </div>
  );
}
