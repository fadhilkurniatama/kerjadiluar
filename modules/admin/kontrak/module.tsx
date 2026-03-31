'use client';

import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import {
  useKontrak,
  useCreateKontrak,
  useUpdateKontrak,
  useDeleteKontrak,
} from '@/hooks/admin/kontrak/hook';
import {
  TKontrak,
  TKontrakFilters,
  TKontrakForm,
} from '@/hooks/admin/kontrak/type.d';
import KontrakFilters from './components/kontrak-filters';
import KontrakTable from './components/kontrak-table';
import KontrakForm from './components/kontrak-form';

function Skeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="flex gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 w-36 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function KontrakModule() {
  const [filters, setFilters] = useState<TKontrakFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<TKontrak | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(t);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useKontrak(debouncedFilters);
  const createMutation = useCreateKontrak();
  const updateMutation = useUpdateKontrak();
  const deleteMutation = useDeleteKontrak();

  const handleSubmit = (form: TKontrakForm) => {
    if (editTarget) {
      updateMutation.mutate(
        { id: editTarget.id, data: form },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditTarget(null);
          },
        }
      );
    } else {
      createMutation.mutate(form, { onSuccess: () => setShowForm(false) });
    }
  };

  const handleEdit = (k: TKontrak) => {
    setEditTarget(k);
    setShowForm(true);
  };
  const handleDelete = (id: string) => {
    if (confirm('Hapus kontrak ini?')) deleteMutation.mutate(id);
  };

  if (isLoading) return <Skeleton />;
  if (isError)
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data kontrak.</p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Coba Lagi
        </button>
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Kontrak</h1>
          <p className="mt-1 text-sm text-gray-500">
            Total {data?.total || 0} kontrak
          </p>
        </div>
        <button
          onClick={() => {
            setEditTarget(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" /> Buat Kontrak
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {editTarget ? 'Edit Kontrak' : 'Buat Kontrak Baru'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditTarget(null);
                }}
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <KontrakForm
              initial={editTarget}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditTarget(null);
              }}
              isLoading={createMutation.isLoading || updateMutation.isLoading}
            />
          </div>
        </div>
      )}

      <KontrakFilters filters={filters} onFilterChange={setFilters} />
      {data && (
        <KontrakTable
          data={data}
          onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
          onLimitChange={(limit) =>
            setFilters((f) => ({ ...f, limit, page: 1 }))
          }
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}
