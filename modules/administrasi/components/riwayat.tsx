'use client';

import { Clock } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/config/api/apiConfig';

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const RiwayatPerubahan = () => {
  const { data: session } = useSession();
  const userId = (session?.user as any)?.id ?? '';

  const { data, isLoading } = useQuery({
    queryKey: ['audit-log', userId],
    queryFn: async () => {
      const res = await api.get('/audit-log', { params: { user_id: userId } });
      return res.data.data ?? [];
    },
    enabled: !!userId,
  });

  const items = data ?? [];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Riwayat Perubahan</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Log semua perubahan data administrasi kamu.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Clock className="h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">Belum ada riwayat perubahan.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {['Tanggal', 'Aksi', 'Detail', 'Oleh'].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item: any, i: number) => (
                <tr key={item.id} className={`border-b last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                      {formatDate(item.created_at)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {item.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate" title={item.detail}>
                    {item.detail ?? '-'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${item.admin_name ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                      {item.admin_name ?? 'Pengguna'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

