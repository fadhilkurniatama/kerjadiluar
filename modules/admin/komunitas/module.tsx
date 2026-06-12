'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useKomunitas, useCreateKomunitas } from '@/hooks/admin/komunitas/hook';
import {
  TKomunitasFilters,
  TKomunitasForm,
  TPostFilters,
} from '@/hooks/admin/komunitas/type.d';
import KomunitasTable from './components/komunitas-table';
import KomunitasForm from './components/komunitas-form';
import PostModerationTable from './components/post-moderation-table';

type Tab = 'komunitas' | 'moderasi';

function ListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-gray-200" />
      <div className="h-64 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function KomunitasModule() {
  const [tab, setTab] = useState<Tab>('komunitas');
  const [filters, setFilters] = useState<TKomunitasFilters>({
    page: 1,
    limit: 10,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [postFilters, setPostFilters] = useState<TPostFilters>({
    page: 1,
    limit: 10,
  });
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(filters), 300);
    return () => clearTimeout(t);
  }, [filters]);

  const { data, isLoading, isError, refetch } = useKomunitas(debouncedFilters);
  const createMutation = useCreateKomunitas();

  const handleCreate = (form: TKomunitasForm) => {
    createMutation.mutate(form, {
      onSuccess: () => {
        setFormOpen(false);
        toast.success('Komunitas berhasil ditambahkan');
      },
      onError: () => {
        toast.error('Gagal menambahkan komunitas');
      },
    });
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'komunitas', label: 'Kelola Komunitas' },
    { key: 'moderasi', label: 'Moderasi Post' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Komunitas</h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola grup komunitas dan moderasi post peserta
          </p>
        </div>
        {tab === 'komunitas' && (
          <button
            onClick={() => setFormOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" />
            Tambah Komunitas
          </button>
        )}
      </div>

      <div className="flex gap-1 rounded-lg bg-gray-100 p-1 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'komunitas' && (
        <>
          <input
            type="text"
            placeholder="Cari komunitas..."
            value={filters.search || ''}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value, page: 1 })
            }
            className="h-10 w-64 rounded-lg border border-gray-200 px-3 text-sm focus:border-red-400 focus:outline-none"
          />
          {isLoading && <ListSkeleton />}
          {isError && (
            <div className="flex flex-col items-center py-16">
              <p className="text-gray-500">Gagal memuat data komunitas.</p>
              <button
                onClick={() => refetch()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
              >
                Coba Lagi
              </button>
            </div>
          )}
          {data && (
            <KomunitasTable
              data={data}
              onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
            />
          )}
        </>
      )}

      {tab === 'moderasi' && (
        <PostModerationTable
          filters={postFilters}
          onFilterChange={setPostFilters}
        />
      )}

      <KomunitasForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreate}
        isLoading={createMutation.isLoading}
      />
    </div>
  );
}
