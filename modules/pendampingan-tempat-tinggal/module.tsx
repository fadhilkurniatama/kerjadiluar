'use client';

import { FC, ReactElement, useState, useMemo } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { AkomodasiCard } from './components';
import { usePendampinganTempatTinggalList } from '../../hooks/pendampingan-tempat-tinggal/hook';

export const PendampinganTempatTinggalModule: FC = (): ReactElement => {
  const [filterType, setFilterType] = useState<string>('Semua');
  const [filterCountry, setFilterCountry] = useState<string>('Semua');
  const [filterCity, setFilterCity] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { data: response, isLoading } = usePendampinganTempatTinggalList();
  const akomodasiList = response?.data ?? [];

  const countries = useMemo(() => ['Semua', ...Array.from(new Set(akomodasiList.map((item) => item.country)))], [akomodasiList]);
  const cities = useMemo(() => ['Semua', ...Array.from(new Set(akomodasiList.map((item) => item.city)))], [akomodasiList]);
  const types = ['Semua', 'Asrama', 'Apartemen', 'Share House'];

  const filteredData = akomodasiList.filter((item) => {
    const typeMatch = filterType === 'Semua' || item.type === filterType;
    const countryMatch = filterCountry === 'Semua' || item.country === filterCountry;
    const cityMatch = filterCity === 'Semua' || item.city === filterCity;
    const searchMatch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.city.toLowerCase().includes(searchQuery.toLowerCase());
    return typeMatch && countryMatch && cityMatch && searchMatch;
  });

  return (
    <BaseLayout title="Pendampingan Tempat Tinggal">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        {/* Background Image - Japanese Houses */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=2000&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/60 via-neutral-800/50 to-red-base/65" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Layanan Akomodasi
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Pendampingan <span className="text-yellow-400">Tempat Tinggal</span>{' '}
            di Jepang & Korea
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            Kami bantu Anda menemukan tempat tinggal yang nyaman dan terjangkau
            di Jepang & Korea. Dari asrama, apartemen, hingga share house dengan
            berbagai fasilitas.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="w-full bg-white py-4 px-6 border-b border-neutral-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center justify-center gap-8">
            {/* Country Filter Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 text-neutral-700 hover:text-red-base text-[15px] font-medium py-2 transition-colors">
                Negara
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[150px]">
                {countries.map((country) => (
                  <button
                    key={country}
                    onClick={() => setFilterCountry(country)}
                    className={`block w-full text-left px-4 py-2.5 text-[14px] hover:bg-neutral-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      filterCountry === country
                        ? 'bg-red-50 text-red-base font-semibold'
                        : 'text-neutral-700'
                    }`}
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 text-neutral-700 hover:text-red-base text-[15px] font-medium py-2 transition-colors">
                Tipe
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[150px]">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`block w-full text-left px-4 py-2.5 text-[14px] hover:bg-neutral-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      filterType === type
                        ? 'bg-red-50 text-red-base font-semibold'
                        : 'text-neutral-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* City Filter Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 text-neutral-700 hover:text-red-base text-[15px] font-medium py-2 transition-colors">
                Kota
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[150px]">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setFilterCity(city)}
                    className={`block w-full text-left px-4 py-2.5 text-[14px] hover:bg-neutral-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      filterCity === city
                        ? 'bg-red-50 text-red-base font-semibold'
                        : 'text-neutral-700'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Cari akomodasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[280px] pl-10 pr-4 py-2 text-[14px] text-neutral-700 border border-neutral-300 rounded-lg focus:outline-none focus:border-red-base focus:ring-1 focus:ring-red-base transition-all"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Result Count */}
          <p className="text-center text-neutral-500 text-[12px] mt-3">
            Menampilkan {filteredData.length} akomodasi
          </p>
        </div>
      </section>

      {/* Akomodasi Grid Section */}
      <section className="w-full bg-[#FFF8F0] py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <p className="text-neutral-600 text-[14px]">
                Coba ubah filter untuk melihat akomodasi lainnya
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
            Butuh Bantuan Memilih?
          </h2>
          <p className="text-neutral-600 text-[15px] mb-8 max-w-[600px] mx-auto">
            Tim kami siap membantu Anda menemukan tempat tinggal yang sesuai
            dengan kebutuhan dan budget. Konsultasi gratis!
          </p>
          <a
            href="/hubungi-kami"
            className="inline-block bg-red-base text-white font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Hubungi Kami Sekarang
          </a>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
