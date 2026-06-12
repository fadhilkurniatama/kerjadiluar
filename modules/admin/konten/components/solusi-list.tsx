'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { TSolusiItem, TSolusiForm } from '@/hooks/admin/konten/type.d';
import { SOLUSI_CATEGORY_LABELS } from '@/hooks/admin/konten/constant';
import {
  useCreateSolusi,
  useUpdateSolusi,
  useDeleteSolusi,
} from '@/hooks/admin/konten/hook';
import SolusiForm from './solusi-form';

const CATEGORY_COLORS: Record<TSolusiItem['category'], string> = {
  persiapan: 'bg-blue-100 text-blue-700',
  penempatan: 'bg-green-100 text-green-700',
  pendampingan: 'bg-purple-100 text-purple-700',
};

type Props = {
  items: TSolusiItem[];
};

export default function SolusiList({ items }: Props) {
  const [editing, setEditing] = useState<TSolusiItem | null | undefined>(
    undefined
  );

  const { mutate: create, isLoading: creating } = useCreateSolusi();
  const { mutate: update, isLoading: updating } = useUpdateSolusi();
  const { mutate: del } = useDeleteSolusi();

  const handleSave = (form: TSolusiForm) => {
    if (editing === null) {
      create(form, {
        onSuccess: () => {
          setEditing(undefined);
          toast.success('Solusi berhasil ditambahkan');
        },
        onError: () => toast.error('Gagal menambahkan solusi'),
      });
    } else if (editing) {
      update(
        { id: editing.id, form },
        {
          onSuccess: () => {
            setEditing(undefined);
            toast.success('Solusi berhasil diperbarui');
          },
          onError: () => toast.error('Gagal memperbarui solusi'),
        }
      );
    }
  };

  return (
    <>
      <div className="flex justify-end">
        <button
          onClick={() => setEditing(null)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" /> Tambah Solusi
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border p-4 ${
              item.isActive
                ? 'border-gray-200 bg-white'
                : 'border-gray-100 bg-gray-50 opacity-60'
            }`}
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  CATEGORY_COLORS[item.category]
                }`}
              >
                {SOLUSI_CATEGORY_LABELS[item.category]}
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setEditing(item)}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() =>
                    del(item.id, {
                      onSuccess: () => toast.success('Solusi berhasil dihapus'),
                      onError: () => toast.error('Gagal menghapus solusi'),
                    })
                  }
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="font-medium text-gray-900">{item.title}</p>
            <p className="mt-1 text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>

      {editing !== undefined && (
        <SolusiForm
          item={editing}
          onSave={handleSave}
          onClose={() => setEditing(undefined)}
          isSaving={creating || updating}
        />
      )}
    </>
  );
}
