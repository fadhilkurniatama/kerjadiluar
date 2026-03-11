'use client';

import { FC, Fragment, ReactElement, useState, useMemo } from 'react';
import {
  DUMMY_LOWONGAN_DILUAR,
  TNegara,
  TKontrak,
  TStatus,
} from '../../hooks/lowongan-diluar/constant';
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
  const [filterKontrak, setFilterKontrak] = useState<TKontrak | 'Semua'>(
    'Semua'
  );
  const [filterStatus, setFilterStatus] = useState<TStatus | 'Semua'>('Semua');
  const [sortBy, setSortBy] = useState<'terbaru' | 'gaji'>('terbaru');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const filteredData = useMemo(() => {
    let result = DUMMY_LOWONGAN_DILUAR.filter((item) => {
      const matchSearch =
        item.judul.toLowerCase().includes(search.toLowerCase()) ||
        item.perusahaan.toLowerCase().includes(search.toLowerCase()) ||
        item.kota.toLowerCase().includes(search.toLowerCase());
      const matchNegara =
        filterNegara === 'Semua' || item.negara === filterNegara;
      const matchKontrak =
        filterKontrak === 'Semua' || item.tipe_kontrak === filterKontrak;
      const matchStatus =
        filterStatus === 'Semua' || item.status === filterStatus;
      return matchSearch && matchNegara && matchKontrak && matchStatus;
    });

    // Sorting
    if (sortBy === 'gaji') {
      result = result.sort((a, b) => b.gaji_max - a.gaji_max);
    } else {
      // Sort by deadline (terbaru = closest deadline first)
      result = result.sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
    }

    return result;
  }, [search, filterNegara, filterKontrak, filterStatus, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  const totalLowongan = DUMMY_LOWONGAN_DILUAR.length;
  const openLowongan = DUMMY_LOWONGAN_DILUAR.filter(
    (item) => item.status === 'open'
  ).length;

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
    setIsLoading(true);
    setCurrentPage(page);

    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
      // Scroll to top of results
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 500);
  };

  // Reset to page 1 when filters change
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
          resultCount={filteredData.length}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Grid cards */}
        <section>
          {isLoading ? (
            // Loading State
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8 max-w-7xl mx-auto">
              {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : paginatedData.length > 0 ? (
            // Data State
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8 max-w-7xl mx-auto">
                {paginatedData.map((lowongan) => (
                  <CardLowonganDiluar key={lowongan.id} data={lowongan} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}

              {/* Results Info */}
              <div className="text-center mt-8">
                <p className="text-neutral-600 font-medium">
                  Menampilkan {startIndex + 1}-
                  {Math.min(endIndex, filteredData.length)} dari{' '}
                  {filteredData.length} lowongan
                </p>
              </div>
            </>
          ) : (
            // Empty State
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
