'use client';

import { useState } from 'react';
import { useVisaApplications, TVisaFilters } from '@/hooks/admin/visa';
import { Eye, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function VisaApplicationTable() {
  const router = useRouter();
  const [filters, setFilters] = useState<TVisaFilters>({
    page: 1,
    limit: 10,
  });

  const { data, isLoading } = useVisaApplications(filters);

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      'in-process': 'bg-blue-100 text-blue-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    const labels = {
      pending: 'Pending',
      'in-process': 'Diproses',
      approved: 'Disetujui',
      rejected: 'Ditolak',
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
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari peserta atau tipe visa..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
              />
            </div>
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setFilters({
                ...filters,
                country: e.target.value as 'jp' | 'kr' | undefined,
                page: 1,
              })
            }
          >
            <option value="">Semua Negara</option>
            <option value="jp">Jepang</option>
            <option value="kr">Korea</option>
          </select>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setFilters({
                ...filters,
                status: e.target.value as any,
                page: 1,
              })
            }
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="in-process">Diproses</option>
            <option value="approved">Disetujui</option>
            <option value="rejected">Ditolak</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Peserta
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tipe Visa
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Negara
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tanggal Submit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data?.data.map((application) => (
              <tr key={application.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    {application.participantName}
                  </div>
                  <div className="text-sm text-gray-500">{application.participantEmail}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{application.visaTypeName}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      application.country === 'jp'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {application.country === 'jp' ? 'Jepang' : 'Korea'}
                  </span>
                </td>
                <td className="px-6 py-4">{getStatusBadge(application.status)}</td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {new Date(application.submittedAt).toLocaleDateString('id-ID')}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => router.push(`/admin/visa/${application.id}`)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
