'use client';

import { FC, ReactElement, useState } from 'react';
import { BaseLayout } from '../../components';
import { useWawancaraPersetujuanList } from '../../hooks/wawancara-persetujuan/hook';
import { WawancaraCard, WawancaraCardSkeleton } from './components';

export const WawancaraPersetujuanModule: FC = (): ReactElement => {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const { data: response, isLoading } = useWawancaraPersetujuanList();
  const wawancaraData = response?.data || [];

  const filteredData = wawancaraData.filter((item) => {
    const matchStatus = statusFilter === 'all' || item.statusUser === statusFilter;
    return matchStatus;
  });

  return (
    <BaseLayout>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        {/* Hero Banner */}
        <section className="bg-gradient-to-r from-pink-600 to-red-600 dark:from-pink-800 dark:to-red-800 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Jadwal Wawancara & Persetujuan
            </h1>
            <p className="text-lg md:text-xl text-pink-100 max-w-3xl mx-auto">
              Kelola jadwal wawancara Anda dengan mudah. Lihat status,
              konfirmasi kehadiran, dan persiapkan diri untuk kesempatan karir
              terbaik.
            </p>
          </div>
        </section>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Filters */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
              Filter Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: 'Semua' },
                { value: 'waiting', label: 'Menunggu' },
                { value: 'approved', label: 'Dikonfirmasi' },
                { value: 'declined', label: 'Ditolak' },
              ].map((status) => (
                <button
                  key={status.value}
                  onClick={() => setStatusFilter(status.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    statusFilter === status.value
                      ? 'bg-pink-600 text-white shadow-lg'
                      : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-pink-50 dark:hover:bg-neutral-700'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          {/* Card Grid */}
          <div className="mb-16">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, index) => (
                  <WawancaraCardSkeleton key={index} />
                ))}
              </div>
            ) : filteredData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredData.map((wawancara) => (
                  <WawancaraCard key={wawancara.id} data={wawancara} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-neutral-800 rounded-2xl shadow-lg">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
                  Tidak Ada Jadwal
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Tidak ada wawancara yang sesuai dengan filter yang dipilih
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </BaseLayout>
  );
};
