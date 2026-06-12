'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { TFaq, TFaqForm } from '@/hooks/admin/konten/type.d';
import {
  useCreateFaq,
  useUpdateFaq,
  useDeleteFaq,
} from '@/hooks/admin/konten/hook';
import FaqForm from './faq-form';

type Props = {
  items: TFaq[];
};

export default function FaqList({ items }: Props) {
  const [editing, setEditing] = useState<TFaq | null | undefined>(undefined);
  const [expanded, setExpanded] = useState<string | null>(null);

  const { mutate: create, isLoading: creating } = useCreateFaq();
  const { mutate: update, isLoading: updating } = useUpdateFaq();
  const { mutate: del } = useDeleteFaq();

  const handleSave = (form: TFaqForm) => {
    if (editing === null) {
      create(form, {
        onSuccess: () => {
          setEditing(undefined);
          toast.success('FAQ berhasil ditambahkan');
        },
        onError: () => toast.error('Gagal menambahkan FAQ'),
      });
    } else if (editing) {
      update(
        { id: editing.id, form },
        {
          onSuccess: () => {
            setEditing(undefined);
            toast.success('FAQ berhasil diperbarui');
          },
          onError: () => toast.error('Gagal memperbarui FAQ'),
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
          <Plus className="h-4 w-4" /> Tambah FAQ
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border ${
              item.isActive
                ? 'border-gray-200 bg-white'
                : 'border-gray-100 bg-gray-50 opacity-60'
            }`}
          >
            <button
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              className="flex w-full items-center justify-between px-4 py-3 text-left"
            >
              <span className="font-medium text-gray-900 text-sm">
                {item.order}. {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${
                  expanded === item.id ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expanded === item.id && (
              <div className="border-t border-gray-100 px-4 pb-3 pt-3">
                <p className="text-sm text-gray-600">{item.answer}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setEditing(item)}
                    className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() =>
                      del(item.id, {
                        onSuccess: () => toast.success('FAQ berhasil dihapus'),
                        onError: () => toast.error('Gagal menghapus FAQ'),
                      })
                    }
                    className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Hapus
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {editing !== undefined && (
        <FaqForm
          item={editing}
          onSave={handleSave}
          onClose={() => setEditing(undefined)}
          isSaving={creating || updating}
        />
      )}
    </>
  );
}
