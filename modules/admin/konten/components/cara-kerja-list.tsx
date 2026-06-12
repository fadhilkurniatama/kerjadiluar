'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { TCaraKerjaStep, TCaraKerjaForm } from '@/hooks/admin/konten/type.d';
import {
  useCreateCaraKerja,
  useUpdateCaraKerja,
  useDeleteCaraKerja,
} from '@/hooks/admin/konten/hook';
import CaraKerjaForm from './cara-kerja-form';

type Props = {
  items: TCaraKerjaStep[];
};

export default function CaraKerjaList({ items }: Props) {
  const [editing, setEditing] = useState<TCaraKerjaStep | null | undefined>(
    undefined
  );

  const { mutate: create, isLoading: creating } = useCreateCaraKerja();
  const { mutate: update, isLoading: updating } = useUpdateCaraKerja();
  const { mutate: del } = useDeleteCaraKerja();

  const handleSave = (form: TCaraKerjaForm) => {
    if (editing === null) {
      create(form, {
        onSuccess: () => {
          setEditing(undefined);
          toast.success('Langkah berhasil ditambahkan');
        },
        onError: () => toast.error('Gagal menambahkan langkah'),
      });
    } else if (editing) {
      update(
        { id: editing.id, form },
        {
          onSuccess: () => {
            setEditing(undefined);
            toast.success('Langkah berhasil diperbarui');
          },
          onError: () => toast.error('Gagal memperbarui langkah'),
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
          <Plus className="h-4 w-4" /> Tambah Langkah
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-start gap-4 rounded-xl border p-4 ${
              item.isActive
                ? 'border-gray-200 bg-white'
                : 'border-gray-100 bg-gray-50 opacity-60'
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {item.order}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-gray-900">{item.title}</p>
              <p className="mt-0.5 text-sm text-gray-500">{item.description}</p>
              <p className="mt-1 text-xs text-gray-400">Icon: {item.icon}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button
                onClick={() => setEditing(item)}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() =>
                  del(item.id, {
                    onSuccess: () => toast.success('Langkah berhasil dihapus'),
                    onError: () => toast.error('Gagal menghapus langkah'),
                  })
                }
                className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing !== undefined && (
        <CaraKerjaForm
          item={editing}
          onSave={handleSave}
          onClose={() => setEditing(undefined)}
          isSaving={creating || updating}
        />
      )}
    </>
  );
}
