'use client';

import { useState } from 'react';
import { useAkomodasi, useDeleteAkomodasi, TAkomodasi, TAkomodasiFilters } from '@/hooks/admin/akomodasi';
import { Edit, Trash2, Plus, Search } from 'lucide-react';

interface AkomodasiTableProps {
  onEdit: (item: TAkomodasi) => void;
  onCreate: () => void;
}

export default function AkomodasiTable({ onEdit, onCreate }: AkomodasiTableProps) {
  const [filters, setFilters] = useState<TAkomodasiFilters>({
    page: 1,
    limit: 10,
  });

  const { data, isLoading } = useAkomodasi(filters);
  const deleteAkomodasi = useDeleteAkomodasi();

  const handleDelete = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus akomodasi ini?')) {
      await deleteAkomodasi.mutateAsync(id);
    }
  };

  const getAvailabilityBadge = (available: number) => {
    if (available === 0) {
      return <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Penuh</span>;
    } else if (available <= 10) {
      return <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">{available} unit</span>;
    } else {
      return <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{available} unit</span>;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex-1 flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari akomodasi..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setFilters({ ...filters, type: e.target.value as any, page: 1 })}
            >
              <option value="">Semua Tipe</option>
              <option value="asrama">Asrama</option>
              <option value="share-house">Share House</option>
              <option value="apartemen">Apartemen</option>
            </select>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setFilters({ ...filters, country: e.target.value as any, page: 1 })}
            >
              <option value="">Semua Negara</option>
              <option value="jp">Jepang</option>
              <option value="kr">Korea</option>
            </select>
          </div>
          <button
            onClick={onCreate}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Tambah Akomodasi
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nama</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipe</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lokasi</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Biaya</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kapasitas</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tersedia</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data?.data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-500 line-clamp-1">{item.description}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.typeLabel}</td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{item.city}</div>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    item.country === 'jp' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {item.country === 'jp' ? 'Jepang' : 'Korea'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {item.isFree ? (
                    <span className="text-green-600 font-semibold">Gratis</span>
                  ) : (
                    `Rp ${item.monthlyFee.toLocaleString('id-ID')}`
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.capacity}</td>
                <td className="px-6 py-4">{getAvailabilityBadge(item.availableUnits)}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    item.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {item.status === 'active' ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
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
    </div>
  );
}
