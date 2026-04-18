'use client';

import { EyeOff, Flag, Trash2, Eye } from 'lucide-react';
import { TPost, TPostFilters } from '@/hooks/admin/komunitas/type.d';
import { usePosts, useModeratePost } from '@/hooks/admin/komunitas/hook';
import { PaginatedResponse } from '@/types/common';

function PostStatusBadge({ status }: { status: TPost['status'] }) {
  const map = {
    published: 'bg-green-100 text-green-700',
    hidden: 'bg-gray-100 text-gray-600',
    flagged: 'bg-red-100 text-red-600',
  };
  const labels = { published: 'Dipublikasikan', hidden: 'Disembunyikan', flagged: 'Dilaporkan' };
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${map[status]}`}>
      {labels[status]}
    </span>
  );
}

type Props = {
  filters: TPostFilters;
  onFilterChange: (f: TPostFilters) => void;
};

export default function PostModerationTable({ filters, onFilterChange }: Props) {
  const { data, isLoading } = usePosts(filters);
  const moderateMutation = useModeratePost();

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-xl bg-gray-100" />;
  }

  const list = data?.data || [];

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Cari konten atau penulis..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
          className="h-10 w-64 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        />
        <select
          value={filters.status || ''}
          onChange={(e) =>
            onFilterChange({ ...filters, status: (e.target.value as TPost['status']) || undefined, page: 1 })
          }
          className="h-10 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
        >
          <option value="">Semua Status</option>
          <option value="published">Dipublikasikan</option>
          <option value="hidden">Disembunyikan</option>
          <option value="flagged">Dilaporkan</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Penulis</th>
              <th className="px-4 py-3 font-medium">Komunitas</th>
              <th className="px-4 py-3 font-medium w-96">Konten</th>
              <th className="px-4 py-3 font-medium">👍</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((p) => (
              <tr key={p.id} className={`hover:bg-gray-50 ${p.status === 'flagged' ? 'bg-red-50/50' : ''}`}>
                <td className="px-4 py-3 font-medium text-gray-800">{p.authorName}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{p.komunitasName}</td>
                <td className="px-4 py-3 max-w-xs">
                  <p className="line-clamp-2 text-gray-700">{p.content}</p>
                </td>
                <td className="px-4 py-3 text-gray-600">{p.likesCount}</td>
                <td className="px-4 py-3"><PostStatusBadge status={p.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    {p.status !== 'published' && (
                      <button
                        onClick={() => moderateMutation.mutate({ id: p.id, action: 'publish' })}
                        title="Publikasikan"
                        className="rounded p-1 hover:bg-green-50"
                      >
                        <Eye className="h-4 w-4 text-green-500" />
                      </button>
                    )}
                    {p.status !== 'hidden' && (
                      <button
                        onClick={() => moderateMutation.mutate({ id: p.id, action: 'hide' })}
                        title="Sembunyikan"
                        className="rounded p-1 hover:bg-gray-100"
                      >
                        <EyeOff className="h-4 w-4 text-gray-500" />
                      </button>
                    )}
                    {p.status !== 'flagged' && (
                      <button
                        onClick={() => moderateMutation.mutate({ id: p.id, action: 'flag' })}
                        title="Tandai Flagged"
                        className="rounded p-1 hover:bg-yellow-50"
                      >
                        <Flag className="h-4 w-4 text-yellow-500" />
                      </button>
                    )}
                    <button
                      onClick={() => moderateMutation.mutate({ id: p.id, action: 'delete' })}
                      title="Hapus"
                      className="rounded p-1 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">Tidak ada post ditemukan.</div>
        )}
      </div>
    </div>
  );
}
