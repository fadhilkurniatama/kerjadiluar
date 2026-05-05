'use client';

import { useState } from 'react';
import { ArrowLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  useKontrakDetail,
  useUpdateKontrakStatus,
} from '@/hooks/admin/kontrak/hook';
import { TKontrakStatus } from '@/hooks/admin/kontrak/type.d';
import KontrakInfo from './components/kontrak-info';
import KontrakTimeline from './components/kontrak-timeline';

const STATUS_OPTIONS: { value: TKontrakStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'in-review', label: 'In Review' },
  { value: 'pending-signature', label: 'Pending Signature' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Selesai' },
  { value: 'terminated', label: 'Terminated' },
];

export default function KontrakDetailModule({ id }: { id: string }) {
  const router = useRouter();
  const { data: kontrak, isLoading, isError } = useKontrakDetail(id);
  const updateStatus = useUpdateKontrakStatus();
  const [selectedStatus, setSelectedStatus] = useState<TKontrakStatus | ''>('');

  if (isLoading)
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 rounded bg-gray-200" />
        <div className="h-64 rounded-xl bg-gray-200" />
        <div className="h-64 rounded-xl bg-gray-200" />
      </div>
    );

  if (isError || !kontrak)
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Kontrak tidak ditemukan.</p>
        <button
          onClick={() => router.back()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
        >
          Kembali
        </button>
      </div>
    );

  const handleUpdateStatus = () => {
    if (!selectedStatus) return;
    updateStatus.mutate(
      { id, status: selectedStatus },
      {
        onSuccess: () => setSelectedStatus(''),
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/admin/kontrak" className="hover:text-red-600">Kontrak</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Detail Kontrak</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <KontrakInfo kontrak={kontrak} />
          {/* Update Status */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Update Status
            </h2>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as TKontrakStatus)
                  }
                  className="w-full appearance-none rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none pr-8"
                >
                  <option value="">Pilih status baru...</option>
                  {STATUS_OPTIONS.filter((s) => s.value !== kontrak.status).map(
                    (o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    )
                  )}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
              </div>
              <button
                onClick={handleUpdateStatus}
                disabled={!selectedStatus || updateStatus.isLoading}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
              >
                {updateStatus.isLoading ? 'Menyimpan...' : 'Update'}
              </button>
            </div>
          </div>
        </div>
        <div>
          <KontrakTimeline status={kontrak.status} />
        </div>
      </div>
    </div>
  );
}
