'use client';

import { useState } from 'react';
import { Pencil, Trash2, Users } from 'lucide-react';
import { toast } from 'sonner';
import { TKomunitas, TKomunitasForm } from '@/hooks/admin/komunitas/type.d';
import {
  useUpdateKomunitas,
  useDeleteKomunitas,
} from '@/hooks/admin/komunitas/hook';
import { PaginatedResponse } from '@/types/common';
import KomunitasForm from './komunitas-form';

const COUNTRY_FLAG: Record<string, string> = { jp: '🇯🇵', kr: '🇰🇷', all: '🌏' };

type Props = {
  data: PaginatedResponse<TKomunitas>;
  onPageChange: (p: number) => void;
};

export default function KomunitasTable({ data, onPageChange }: Props) {
  const [editTarget, setEditTarget] = useState<TKomunitas | null>(null);
  const updateMutation = useUpdateKomunitas();
  const deleteMutation = useDeleteKomunitas();

  const handleUpdate = (form: TKomunitasForm) => {
    if (!editTarget) return;
    updateMutation.mutate(
      { id: editTarget.id, form },
      {
        onSuccess: () => {
          setEditTarget(null);
          toast.success('Komunitas berhasil diperbarui');
        },
        onError: () => toast.error('Gagal memperbarui komunitas'),
      }
    );
  };

  const { data: list, total, page, limit, totalPages } = data;

  return (
    <>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Nama Komunitas</th>
              <th className="px-4 py-3 font-medium">Negara</th>
              <th className="px-4 py-3 font-medium">Anggota</th>
              <th className="px-4 py-3 font-medium">Post</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map((k) => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{k.name}</p>
                  <p className="text-xs text-gray-400 line-clamp-1">
                    {k.description}
                  </p>
                </td>
                <td className="px-4 py-3 text-base">
                  {COUNTRY_FLAG[k.country]}
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1 text-gray-600">
                    <Users className="h-3.5 w-3.5" />
                    {k.memberCount.toLocaleString()}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{k.postCount}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      k.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {k.status === 'active' ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditTarget(k)}
                      className="rounded p-1 hover:bg-gray-100"
                    >
                      <Pencil className="h-4 w-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() =>
                        deleteMutation.mutate(k.id, {
                          onSuccess: () =>
                            toast.success('Komunitas berhasil dihapus'),
                          onError: () =>
                            toast.error('Gagal menghapus komunitas'),
                        })
                      }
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
          <div className="py-12 text-center text-sm text-gray-400">
            Belum ada komunitas.
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Total {total} komunitas</span>
        <div className="flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`h-8 w-8 rounded-lg text-xs font-medium ${
                p === page
                  ? 'bg-red-600 text-white'
                  : 'border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <KomunitasForm
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        onSubmit={handleUpdate}
        isLoading={updateMutation.isLoading}
        editData={editTarget}
      />
    </>
  );
}
