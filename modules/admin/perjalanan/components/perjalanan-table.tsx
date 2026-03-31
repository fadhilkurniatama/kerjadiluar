'use client';

import { useState } from 'react';
import { usePerjalanan, useUpdatePerjalananStatus, TPerjalananFilters } from '@/hooks/admin/perjalanan';
import { Search, Edit } from 'lucide-react';
import StatusUpdateModal from './status-update-modal';

export default function PerjalananTable() {
  const [filters, setFilters] = useState<TPerjalananFilters>({
    page: 1,
    limit: 10,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data, isLoading } = usePerjalanan(filters);

  const getStatusBadge = (status: string) => {
    const badges = {
      planned: 'bg-gray-100 text-gray-800',
      booked: 'bg-blue-100 text-blue-800',
      departed: 'bg-yellow-100 text-yellow-800',
      arrived: 'bg-green-100 text-green-800',
    };
    const labels = {
      planned: 'Direncanakan',
      booked: 'Dipesan',
      departed: 'Berangkat',
      arrived: 'Tiba',
    };
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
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
    <>
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari peserta, rute, atau maskapai..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
                />
              </div>
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setFilters({ ...filters, status: e.target.value as any, page: 1 })}
            >
              <option value="">Semua Status</option>
              <option value="planned">Direncanakan</option>
              <option value="booked">Dipesan</option>
              <option value="departed">Berangkat</option>
              <option value="arrived">Tiba</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Peserta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rute</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Maskapai</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No Tiket</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data?.data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.participantName}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.route}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.airline}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {new Date(item.departureDate).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.ticketNumber || '-'}</td>
                  <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedId(item.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedId && (
        <StatusUpdateModal
          perjalananId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}
