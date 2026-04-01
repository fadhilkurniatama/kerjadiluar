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
    <div className="grid grid-cols-1 gap-4">
      {data.map((p) => (
        <div
          key={p.id}
          className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300"
        >
          <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-red-500 to-orange-500" />

          <div className="p-6 pl-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                    {p.title}
                  </h3>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadgeColor(
                      p.status
                    )}`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {p.description}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 text-blue-600 font-medium">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    {p.modules.length} modul
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => router.push(`/admin/pembekalan/${p.id}`)}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
                  title="Detail"
                >
                  <Eye className="h-4 w-4" />
                  Detail
                </button>
                <button
                  onClick={() => onEdit(p)}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-green-600 bg-green-50 hover:bg-green-100 transition-colors"
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    deleteConfirm === p.id
                      ? 'bg-red-600 text-white'
                      : 'text-red-600 bg-red-50 hover:bg-red-100'
                  }`}
                  title={
                    deleteConfirm === p.id
                      ? 'Klik lagi untuk konfirmasi'
                      : 'Hapus'
                  }
                >
                  <Trash2 className="h-4 w-4" />
                  {deleteConfirm === p.id ? 'Konfirmasi?' : 'Hapus'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      {data.length === 0 && (
        <div className="rounded-2xl bg-white border-2 border-dashed border-gray-200 p-12 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">
            Tidak ada pembekalan ditemukan
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Klik tombol "Tambah Pembekalan" untuk membuat yang baru
          </p>
        </div>
      )}
    </div>
  );
}
