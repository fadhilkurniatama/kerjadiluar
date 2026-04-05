'use client';

import { FC, Fragment, ReactElement, useState } from 'react';
import {
  TNegara,
  TKontrak,
  TStatus,
} from '../../hooks/lowongan-diluar/constant';
import { useLowonganDiluarList } from '../../hooks/lowongan-diluar/hook';
import {
  CardLowonganDiluar,
  HeroSection,
  FilterSection,
  SkeletonCard,
  EmptyState,
  Pagination,
  Footer,
} from './components';

const ITEMS_PER_PAGE = 6;

export const LowonganDiluarModule: FC = (): ReactElement => {
  const [search, setSearch] = useState('');
  const [filterNegara, setFilterNegara] = useState<TNegara | 'Semua'>('Semua');
  const [filterKontrak, setFilterKontrak] = useState<TKontrak | 'Semua'>('Semua');
  const [filterStatus, setFilterStatus] = useState<TStatus | 'Semua'>('Semua');
  const [sortBy, setSortBy] = useState<'terbaru' | 'gaji'>('terbaru');
  const [currentPage, setCurrentPage] = useState(1);

  const { data: response, isLoading } = useLowonganDiluarList({
    search: search || undefined,
    negara: filterNegara === 'Semua' ? undefined : filterNegara,
    tipe_kontrak: filterKontrak === 'Semua' ? undefined : filterKontrak,
    status: filterStatus === 'Semua' ? undefined : filterStatus,
    page: currentPage,
    limit: ITEMS_PER_PAGE,
  });

  const lowonganList = response?.data || [];
  const totalPages = response?.meta?.totalPages || 1;
  const totalLowongan = response?.meta?.total || 0;
  const openLowongan = lowonganList.filter((item) => item.status === 'open').length;

  const hasActiveFilters =
    filterNegara !== 'Semua' ||
    filterKontrak !== 'Semua' ||
    filterStatus !== 'Semua' ||
    search !== '';

  const handleReset = () => {
    setSearch('');
    setFilterNegara('Semua');
    setFilterKontrak('Semua');
    setFilterStatus('Semua');
    setSortBy('terbaru');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleFilterChange = (callback: () => void) => {
    callback();
    setCurrentPage(1);
  };

  return (
    <Fragment>
      {/* Hero Section - Full Width */}
      <HeroSection
        totalLowongan={totalLowongan}
        openLowongan={openLowongan}
        search={search}
        onSearchChange={(value) => handleFilterChange(() => setSearch(value))}
      />

      {/* Main Content with Padding */}
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] pb-[60px] pt-6">
        <FilterSection
          filterNegara={filterNegara}
          filterKontrak={filterKontrak}
          filterStatus={filterStatus}
          sortBy={sortBy}
          onFilterNegaraChange={(value) =>
            handleFilterChange(() => setFilterNegara(value))
          }
          onFilterKontrakChange={(value) =>
            handleFilterChange(() => setFilterKontrak(value))
          }
          onFilterStatusChange={(value) =>
            handleFilterChange(() => setFilterStatus(value))
          }
          onSortChange={(value) => handleFilterChange(() => setSortBy(value))}
          onReset={handleReset}
          resultCount={response?.meta?.total || 0}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Grid cards */}
        <section>
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8 max-w-7xl mx-auto">
              {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : lowonganList.length > 0 ? (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8 max-w-7xl mx-auto">
                {lowonganList.map((lowongan) => (
                  <CardLowonganDiluar key={lowongan.id} data={lowongan} />
                ))}
              </div>

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}

              <div className="text-center mt-8">
                <p className="text-neutral-600 font-medium">
                  Menampilkan {lowonganList.length} dari {response?.meta?.total || 0} lowongan
                </p>
              </div>
            </>
          ) : (
            <EmptyState
              hasActiveFilters={hasActiveFilters}
              onReset={handleReset}
            />
          )}
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </Fragment>
  );
};
