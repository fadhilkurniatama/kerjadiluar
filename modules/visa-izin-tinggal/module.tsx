'use client';

import { FC, ReactElement, useState, useMemo } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { VisaCard } from './components';
import { useVisaIzinTinggalList } from '../../hooks/visa-izin-tinggal/hook';
import { FileCheck, Search } from 'lucide-react';

export const VisaIzinTinggalModule: FC = (): ReactElement => {
  const [filterCountry, setFilterCountry] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');

  const { data: response, isLoading } = useVisaIzinTinggalList();
  const visaList = response?.data ?? [];

  const countries = useMemo(() => ['Semua', ...Array.from(new Set(visaList.map((item) => item.negara)))], [visaList]);
  const statuses = ['Semua', 'Tersedia', 'Tidak Tersedia'];

  const filteredData = visaList.filter((item) => {
    const countryMatch = filterCountry === 'Semua' || item.negara === filterCountry;
    const statusMatch =
      filterStatus === 'Semua' ||
      (filterStatus === 'Tersedia' && item.status === 'available') ||
      (filterStatus === 'Tidak Tersedia' && item.status === 'unavailable');
    return countryMatch && statusMatch;
  });

  return (
    <BaseLayout title="Visa & Izin Tinggal">
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

          <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                <FileCheck className="w-4 h-4" /> Layanan Visa
              </div>

              <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                Visa & <br />
                Izin Tinggal
              </h1>

              <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-6 drop-shadow-md">
                Kami bantu proses pengurusan visa dan izin tinggal untuk Jepang & Korea Selatan dengan proses yang mudah dan terpercaya.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="container mx-auto px-4 pt-8 pb-2 max-w-7xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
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

            {/* Status */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm font-medium bg-white"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s === 'Semua' ? 'Semua Status' : s}</option>
              ))}
            </select>
          </div>

          <p className="text-neutral-500 text-sm mb-4">
            Menampilkan {filteredData.length} visa
          </p>
        </div>

        {/* Content Grid */}
        <div className="container mx-auto px-4 pb-12 max-w-7xl">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-neutral-200 p-6 animate-pulse">
                  <div className="h-6 bg-neutral-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-neutral-200 rounded w-1/2 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-neutral-200 rounded w-full"></div>
                    <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredData.map((visa) => (
                <VisaCard key={visa.id} {...visa} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-neutral-900 text-xl font-bold mb-2">
                Tidak Ada Visa
              </h3>
              <p className="text-neutral-600 text-sm">
                Coba ubah filter untuk melihat visa lainnya
              </p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <section className="w-full bg-white py-16 px-6">
          <div className="max-w-[900px] mx-auto text-center">
            <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
              Butuh Bantuan Pengurusan Visa?
            </h2>
            <p className="text-neutral-600 text-base mb-8 max-w-[600px] mx-auto">
              Tim kami siap membantu Anda dalam proses pengurusan visa dari awal hingga selesai. Konsultasi gratis!
            </p>
            <a
              href="/customer-care"
              className="inline-block bg-red-base text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-yellow-400 hover:text-neutral-900 transition-all duration-200 shadow-md hover:shadow-lg"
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
