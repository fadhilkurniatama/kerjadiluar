'use client';

import { FC, ReactElement } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatGaji } from '../../../hooks/lowongan-diluar/constant';
import { TLowonganDiluar } from '../../../hooks/lowongan-diluar/type';

interface DetailLowonganModuleProps {
  data: TLowonganDiluar;
}

export const DetailLowonganModule: FC<DetailLowonganModuleProps> = ({
  data,
}): ReactElement => {
  const router = useRouter();

  if (!data)
    return <div className="p-10 text-center">Data tidak ditemukan</div>;

  const {
    judul,
    perusahaan,
    negara,
    kota,
    gajiMin,
    gajiMax,
    mataUang,
    tipeKontrak,
    status,
    deskripsi,
    deskripsiLengkap,
    tanggungjawab,
    kualifikasi,
    benefit,
    deadline,
    kategori,
  } = data;

  const isJepang = negara === 'Jepang';
  const isOpen = status === 'open';

  return (
    <main className="bg-gradient-to-br from-[#FCF9F2] via-white to-[#FDF3F2] min-h-screen pt-4 pb-20">
      {/* Back navigation */}
      <div className="max-w-6xl mx-auto px-5 mb-6">
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-[#8C1712] transition-all duration-300 hover:gap-3"
        >
          <svg
            className="w-5 h-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Kembali ke Daftar Lowongan
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Header Card with Enhanced Design */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#C33149] via-[#AC1F18] to-[#8C1712] rounded-3xl p-8 md:p-10 shadow-2xl">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            {/* Floating Decorative Icons */}
            <div
              className="absolute top-8 right-8 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 animate-bounce"
              style={{ animationDuration: '3s' }}
            >
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
              {/* Company Logo with Glow Effect */}
              <div className="relative group">
                <div className="absolute inset-0 bg-white/30 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative w-28 h-28 rounded-3xl flex-shrink-0 flex items-center justify-center text-5xl font-extrabold text-white shadow-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 group-hover:scale-105 transition-transform duration-300">
                  {perusahaan.charAt(0)}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold backdrop-blur-md border ${
                      isOpen
                        ? 'bg-green-500/90 text-white border-green-400/50 shadow-lg shadow-green-500/30'
                        : 'bg-neutral-500/90 text-white border-neutral-400/50'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOpen ? 'bg-white animate-pulse' : 'bg-neutral-300'
                      }`}
                    />
                    {isOpen ? 'Lowongan Buka' : 'Lowongan Tutup'}
                  </span>
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30 backdrop-blur-md">
                    {kategori}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30 backdrop-blur-md">
                    {isJepang ? '🇯🇵' : '🇰🇷'} {negara}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-3 drop-shadow-lg">
                  {judul}
                </h1>
                <div className="flex items-center gap-3 text-white/90 mb-4">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <p className="text-xl font-bold">{perusahaan}</p>
                </div>
                <div className="flex items-center gap-2 text-white/80">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="font-semibold">
                    {kota}, {negara}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Info Card */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-neutral-100 space-y-8">
            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4 border-b pb-2">
                Deskripsi Pekerjaan
              </h2>
              <p className="text-neutral-600 leading-relaxed text-base mb-4">
                {deskripsiLengkap || deskripsi}
              </p>
            </section>

            {tanggungjawab && tanggungjawab.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-neutral-900 mb-4 border-b pb-2">
                  Tanggung Jawab
                </h2>
                <ul className="list-disc pl-5 text-neutral-600 space-y-2 text-base">
                  {tanggungjawab.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {kualifikasi && kualifikasi.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-neutral-900 mb-4 border-b pb-2">
                  Kualifikasi
                </h2>
                <ul className="list-disc pl-5 text-neutral-600 space-y-2 text-base">
                  {kualifikasi.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {benefit && benefit.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-neutral-900 mb-4 border-b pb-2">
                  Benefit & Fasilitas
                </h2>
                <ul className="list-disc pl-5 text-neutral-600 space-y-2 text-base">
                  {benefit.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Sidebar Info & Action */}
        <div className="space-y-6">
          {/* Summary Box */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
            <h3 className="text-lg font-bold text-neutral-900 mb-5">
              Ringkasan Lowongan
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FDF3F2] text-[#8C1712] flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Lokasi
                  </p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {kota}, {negara} {isJepang ? '🇯🇵' : '🇰🇷'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-success-50 text-success-600 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Estimasi Pendapatan
                  </p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {formatGaji(gajiMin, gajiMax, mataUang)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Tipe Kontrak
                  </p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {tipeKontrak}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Batas Waktu
                  </p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {deadline}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href={isOpen ? `/lowongan-diluar/apply/${data.id}` : '#'}
                onClick={(e) => !isOpen && e.preventDefault()}
              >
                <button
                  disabled={!isOpen}
                  className={`w-full py-4 rounded-xl text-lg font-bold shadow-lg transition-all duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-r from-[#AC1F18] to-[#8C1712] text-white hover:to-[#6B100C] hover:shadow-xl hover:-translate-y-1 active:scale-95'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  {isOpen ? 'Lamar Pekerjaan Ini' : 'Pendaftaran Ditutup'}
                </button>
              </Link>
              {isOpen && (
                <p className="text-center text-xs text-neutral-400 mt-3 font-medium">
                  Persiapkan CV terbaik Anda sebelum melamar
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
