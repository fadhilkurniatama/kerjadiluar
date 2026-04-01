'use client';

import { useState } from 'react';
import { Edit, Trash2, Users, MessageSquare, Eye } from 'lucide-react';
import {
  TKomunitas,
  PaginatedResponse,
} from '../../../../hooks/admin/komunitas';

interface Props {
  data: PaginatedResponse<TKomunitas>;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onEdit: (komunitas: TKomunitas) => void;
  onDelete: (id: string) => void;
  onViewDetail: (id: string) => void;
}

function getCountryBadge(country: string) {
  const styles = {
    jp: 'bg-red-100 text-red-800',
    kr: 'bg-blue-100 text-blue-800',
    all: 'bg-green-100 text-green-800',
  };

  const labels = {
    jp: 'Jepang',
    kr: 'Korea',
    all: 'Semua',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[country as keyof typeof styles]
      }`}
    >
      {labels[country as keyof typeof labels]}
    </span>
  );
}

function getStatusBadge(status: string) {
  const styles = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    active: 'Aktif',
    inactive: 'Tidak Aktif',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[status as keyof typeof styles]
      }`}
    >
      {labels[status as keyof typeof labels]}
    </span>
  );
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function KomunitasTable({
  data,
  onPageChange,
  onLimitChange,
  onEdit,
  onDelete,
  onViewDetail,
}: Props) {
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    onDelete(id);
    setDeleteConfirm(null);
  };

  return (
    <div className="bg-white rounded-lg border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nama Komunitas
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Negara
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Members
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Posts
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dibuat
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.data.map((komunitas) => (
              <tr key={komunitas.id} className="hover:bg-gray-50">
                <td className="px-4 py-4">
                  <div>
                    <div className="font-medium text-gray-900">
                      {komunitas.name}
                    </div>
                    <div className="text-sm text-gray-500 line-clamp-2">
                      {komunitas.description}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  {getCountryBadge(komunitas.country)}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-1 text-gray-900">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">
                      {komunitas.memberCount.toLocaleString()}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-1 text-gray-900">
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{komunitas.postCount}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  {getStatusBadge(komunitas.status)}
                </td>
                <td className="px-4 py-4">
                  <div className="text-gray-900">
                    {formatDate(komunitas.createdAt)}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onViewDetail(komunitas.id)}
                      className="p-1 text-blue-600 hover:text-blue-800"
                      title="Lihat Detail"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(komunitas)}
                      className="p-1 text-gray-600 hover:text-gray-800"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(komunitas.id)}
                      className="p-1 text-red-600 hover:text-red-800"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t bg-gray-50 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">
            Menampilkan {(data.page - 1) * data.limit + 1} -{' '}
            {Math.min(data.page * data.limit, data.total)} dari {data.total}{' '}
            komunitas
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={data.limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>

          <div className="flex space-x-1">
            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`px-3 py-1 text-sm rounded ${
                    page === data.page
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Konfirmasi Hapus</h3>
            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin menghapus komunitas ini? Tindakan ini
              tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
