'use client';

import { FC, ReactElement, useState, useMemo } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { VisaCard } from './components';
import { useVisaIzinTinggalList } from '../../hooks/visa-izin-tinggal/hook';

export const VisaIzinTinggalModule: FC = (): ReactElement => {
  const [filterCountry, setFilterCountry] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');

  const { data: response, isLoading } = useVisaIzinTinggalList();
  const visaList = response?.data ?? [];

  const countries = useMemo(() => ['Semua', ...Array.from(new Set(visaList.map((item) => item.country)))], [visaList]);
  const statuses = ['Semua', 'Tersedia', 'Tidak Tersedia'];

  const filteredData = visaList.filter((item) => {
    const countryMatch = filterCountry === 'Semua' || item.country === filterCountry;
    const statusMatch =
      filterStatus === 'Semua' ||
      (filterStatus === 'Tersedia' && item.status === 'available') ||
      (filterStatus === 'Tidak Tersedia' && item.status === 'unavailable');
    return countryMatch && statusMatch;
  });

  return (
    <BaseLayout title="Visa & Izin Tinggal">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/70 via-neutral-800/60 to-red-base/70" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Layanan Visa
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Visa & <span className="text-yellow-400">Izin Tinggal</span>
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            Kami bantu proses pengurusan visa dan izin tinggal untuk Jepang &
            Korea Selatan. Dari visa kerja, pelajar, hingga visa khusus lainnya
            dengan proses yang mudah dan terpercaya.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="w-full bg-white py-4 px-6 border-b border-neutral-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center justify-center gap-8 flex-wrap">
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
              <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[180px]">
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

            {/* Status Filter Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 text-neutral-700 hover:text-red-base text-[15px] font-medium py-2 transition-colors">
                Status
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
              <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[180px]">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`block w-full text-left px-4 py-2.5 text-[14px] hover:bg-neutral-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      filterStatus === status
                        ? 'bg-red-50 text-red-base font-semibold'
                        : 'text-neutral-700'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Count */}
          <p className="text-center text-neutral-500 text-[12px] mt-3">
            Menampilkan {filteredData.length} visa
          </p>
        </div>
      </section>

      {/* Visa Grid Section */}
      <section className="w-full bg-[#FFF8F0] py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
              <p className="text-neutral-600 text-[14px]">
                Coba ubah filter untuk melihat visa lainnya
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
            Butuh Bantuan Pengurusan Visa?
          </h2>
          <p className="text-neutral-600 text-[15px] mb-8 max-w-[600px] mx-auto">
            Tim kami siap membantu Anda dalam proses pengurusan visa dari awal
            hingga selesai. Konsultasi gratis!
          </p>
          <a
            href="/hubungi-kami"
            className="inline-block bg-red-base text-white font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-yellow-400 hover:text-neutral-900 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Hubungi Kami Sekarang
          </a>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
