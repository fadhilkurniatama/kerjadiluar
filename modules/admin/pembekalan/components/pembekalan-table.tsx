'use client';

import { useRouter } from 'next/navigation';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { TPembekalan } from '@/hooks/admin/pembekalan/type.d';
import { useState } from 'react';

function getStatusBadgeColor(status: string): string {
  if (status === 'published') return 'bg-green-100 text-green-700';
  if (status === 'draft') return 'bg-gray-100 text-gray-700';
  return 'bg-red-100 text-red-700';
}

type Props = {
  data: TPembekalan[];
  onEdit: (pembekalan: TPembekalan) => void;
  onDelete: (id: string) => void;
};

export default function PembekalanTable({ data, onEdit, onDelete }: Props) {
  const router = useRouter();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      onDelete(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-gray-50 text-gray-500">
            <th className="px-4 py-3 font-medium">Judul Pembekalan</th>
            <th className="px-4 py-3 font-medium">Jumlah Modul</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr
              key={p.id}
              className="border-b last:border-0 hover:bg-gray-50 transition-colors"
            >
              <td className="px-4 py-3">
                <p className="font-medium text-gray-900">{p.title}</p>
                <p className="text-xs text-gray-400 line-clamp-1">
                  {p.description}
                </p>
              </td>
              <td className="px-4 py-3 text-gray-600">
                {p.modules.length} modul
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getStatusBadgeColor(
                    p.status
                  )}`}
                >
                  {p.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => router.push(`/admin/pembekalan/${p.id}`)}
                    className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Detail"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onEdit(p)}
                    className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50 transition-colors"
                    title="Edit"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                      deleteConfirm === p.id
                        ? 'bg-red-600 text-white'
                        : 'text-red-600 hover:bg-red-50'
                    }`}
                    title={
                      deleteConfirm === p.id
                        ? 'Klik lagi untuk konfirmasi'
                        : 'Hapus'
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-12 text-center text-gray-400">
                Tidak ada pembekalan ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
