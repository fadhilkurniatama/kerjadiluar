'use client';

import { FC, ReactElement, useState, useMemo } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { AkomodasiCard } from './components';
import { usePendampinganTempatTinggalList } from '../../hooks/pendampingan-tempat-tinggal/hook';
import { Home, Search } from 'lucide-react';

export const PendampinganTempatTinggalModule: FC = (): ReactElement => {
  const [filterType, setFilterType] = useState<string>('Semua');
  const [filterCountry, setFilterCountry] = useState<string>('Semua');
  const [filterCity, setFilterCity] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { data: response, isLoading } = usePendampinganTempatTinggalList();
  const akomodasiList = response?.data ?? [];

  const countries = useMemo(() => ['Semua', ...Array.from(new Set(akomodasiList.map((item) => item.negara)))], [akomodasiList]);
  const cities = useMemo(() => ['Semua', ...Array.from(new Set(akomodasiList.map((item) => item.kota)))], [akomodasiList]);
  const types = ['Semua', 'Asrama', 'Apartemen', 'Share House'];

  const filteredData = akomodasiList.filter((item) => {
    const typeMatch = filterType === 'Semua' || item.tipe === filterType;
    const countryMatch = filterCountry === 'Semua' || item.negara === filterCountry;
    const cityMatch = filterCity === 'Semua' || item.kota === filterCity;
    const searchMatch =
      searchQuery === '' ||
      item.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.deskripsi?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.kota?.toLowerCase().includes(searchQuery.toLowerCase());
    return typeMatch && countryMatch && cityMatch && searchMatch;
  });

  return (
    <BaseLayout title="Pendampingan Tempat Tinggal">
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

          <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                <Home className="w-4 h-4" /> Layanan Akomodasi
              </div>

              <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                Pendampingan <br />
                Tempat Tinggal
              </h1>

              <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-6 drop-shadow-md">
                Kami bantu Anda menemukan tempat tinggal yang nyaman dan terjangkau di Jepang & Korea.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="container mx-auto px-4 pt-8 pb-2 max-w-7xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {/* Search Bar */}
            <div className="relative flex-1 min-w-[300px] max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari akomodasi berdasarkan nama, deskripsi, atau kota..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all text-sm font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Country */}
              <select
                value={filterCountry}
                onChange={(e) => setFilterCountry(e.target.value)}
                className="px-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm font-medium bg-white"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>{c === 'Semua' ? 'Semua Negara' : c}</option>
                ))}
              </select>

              {/* Type */}
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm font-medium bg-white"
              >
                {types.map((t) => (
                  <option key={t} value={t}>{t === 'Semua' ? 'Semua Tipe' : t}</option>
                ))}
              </select>

              {/* City */}
              <select
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
                className="px-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm font-medium bg-white"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c === 'Semua' ? 'Semua Kota' : c}</option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-neutral-500 text-sm mb-4">
            Menampilkan {filteredData.length} akomodasi
          </p>
        </div>

        {/* Content Grid */}
        <div className="container mx-auto px-4 pb-12 max-w-7xl">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-neutral-200 p-6 animate-pulse">
                  <div className="h-40 bg-neutral-200 rounded-lg mb-4"></div>
                  <div className="h-6 bg-neutral-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-neutral-200 rounded w-1/2 mb-4"></div>
                </div>
              ))}
            </div>
          ) : filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map((akomodasi) => (
                <AkomodasiCard key={akomodasi.id} {...akomodasi} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-neutral-900 text-xl font-bold mb-2">
                Tidak Ada Akomodasi
              </h3>
              <p className="text-neutral-600 text-sm">
                Coba ubah filter untuk melihat akomodasi lainnya
              </p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <section className="w-full bg-white py-16 px-6">
          <div className="max-w-[900px] mx-auto text-center">
            <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
              Butuh Bantuan Memilih?
            </h2>
            <p className="text-neutral-600 text-base mb-8 max-w-[600px] mx-auto">
              Tim kami siap membantu Anda menemukan tempat tinggal yang sesuai dengan kebutuhan dan budget. Konsultasi gratis!
            </p>
            <a
              href="/customer-care"
              className="inline-block bg-red-base text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Hubungi Kami Sekarang
            </a>
          </div>
        </section>

        <LayoutFooter />
      </div>
    </BaseLayout>
  );
};
