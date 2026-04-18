'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuditLogs } from '@/hooks/admin/audit-log/hook';
import { TAuditLogFilters } from '@/hooks/admin/audit-log/type.d';
import AuditFilters from './components/audit-filters';
import AuditTable from './components/audit-table';

export default function AuditLogModule() {
  const [filters, setFilters] = useState<TAuditLogFilters>({ page: 1, limit: 20 });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(t);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useAuditLogs(debouncedFilters);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
          <ShieldCheck className="h-5 w-5 text-gray-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
          <p className="text-sm text-gray-500">Riwayat semua aktivitas admin — read only</p>
        </div>
      </div>

      <AuditFilters filters={filters} onFilterChange={setFilters} />

      {isLoading && (
        <div className="space-y-2 animate-pulse">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-12 rounded-lg bg-gray-200" />
          ))}
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center py-16">
          <p className="text-gray-500">Gagal memuat audit log.</p>
          <button onClick={() => refetch()} className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white">Coba Lagi</button>
        </div>
      )}

      {data && (
        <AuditTable data={data} onPageChange={(page) => setFilters((f) => ({ ...f, page }))} />
      )}
    </div>
  );
}
