'use client';

import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  useKomunitas,
  useCreateKomunitas,
  useUpdateKomunitas,
  useDeleteKomunitas,
  TKomunitasFilters,
  TKomunitas,
} from '../../../hooks/admin/komunitas';
import { KomunitasTable } from './components/komunitas-table';
import { KomunitasForm } from './components/komunitas-form';

function ListSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse bg-gray-200 h-16 rounded-lg" />
      ))}
    </div>
  );
}

export default function KomunitasModule() {
  const router = useRouter();
  const [filters, setFilters] = useState<TKomunitasFilters>({
    page: 1,
    limit: 10,
  });
  const [localSearch, setLocalSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<TKomunitas | null>(null);

  // Queries
  const { data, isLoading, error } = useKomunitas(filters);

  // Mutations
  const createKomunitas = useCreateKomunitas();
  const updateKomunitas = useUpdateKomunitas();
  const deleteKomunitas = useDeleteKomunitas();

  const handleFilterChange = (newFilters: TKomunitasFilters) => {
    setFilters(newFilters);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((prev) => ({ ...prev, search: localSearch, page: 1 }));
  };

  const handleStatusFilter = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status: status === 'all' ? undefined : (status as any),
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setFilters((prev) => ({ ...prev, limit, page: 1 }));
  };

  const handleCreate = () => {
    setEditData(null);
    setShowForm(true);
  };

  const handleEdit = (komunitas: TKomunitas) => {
    setEditData(komunitas);
    setShowForm(true);
  };

  const handleFormSubmit = (formData: any) => {
    if (editData) {
      updateKomunitas.mutate(
        { id: editData.id, data: formData },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditData(null);
          },
        }
      );
    } else {
      createKomunitas.mutate(formData, {
        onSuccess: () => {
          setShowForm(false);
        },
      });
    }
  };

  const handleDelete = (id: string) => {
    deleteKomunitas.mutate(id);
  };

  const handleViewDetail = (id: string) => {
    router.push(`/admin/komunitas/${id}`);
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="text-red-800">
          Terjadi kesalahan saat memuat data komunitas. Silakan coba lagi.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Komunitas</h1>
          <p className="text-gray-600">
            Kelola grup komunitas dan moderasi post
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Komunitas</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari nama komunitas atau deskripsi..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </form>

          {/* Status Filter */}
          <select
            value={filters.status || 'all'}
            onChange={(e) => handleStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Semua Status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Tidak Aktif</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-gray-900">{data.total}</div>
            <div className="text-sm text-gray-600">Total Komunitas</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-green-600">
              {data.data.filter((k) => k.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600">Aktif</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-gray-600">
              {data.data.filter((k) => k.status === 'inactive').length}
            </div>
            <div className="text-sm text-gray-600">Tidak Aktif</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-blue-600">
              {data.data
                .reduce((sum, k) => sum + k.memberCount, 0)
                .toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Members</div>
          </div>
        </div>
      )}

      {/* Table */}
      {isLoading ? (
        <ListSkeleton />
      ) : data ? (
        <KomunitasTable
          data={data}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onViewDetail={handleViewDetail}
        />
      ) : null}

      {/* Form Modal */}
      <KomunitasForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditData(null);
        }}
        onSubmit={handleFormSubmit}
        editData={editData}
        isLoading={createKomunitas.isLoading || updateKomunitas.isLoading}
      />
    </div>
  );
}
