'use client';

import { FC, ReactElement } from 'react';
import { Globe } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface HeroSectionProps {
  totalLowongan: number;
  openLowongan: number;
  search: string;
  onSearchChange: (value: string) => void;
}

export const HeroSection: FC<HeroSectionProps> = ({
  totalLowongan,
  openLowongan,
  search,
  onSearchChange,
}): ReactElement => {
  return (
    <section className="relative">
      {/* Background Image - Full Cover */}
      <Image
        width={1920}
        height={1080}
        src="/images/background-japan.png"
        alt="hero-background"
        className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
        priority={true}
      />
      {/* Overlay to hide watermark at bottom right */}
      <div className="absolute bottom-0 right-0 w-64 h-24 bg-gradient-to-l from-[#4a1f2e] via-[#4a1f2e]/80 to-transparent z-[2]" />

      {/* Breadcrumb */}
      <div className="relative z-10 px-4 lg:px-[66px] pt-4">
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/beranda"
            className="text-white/80 hover:text-white transition"
          >
            Beranda
          </Link>
          <span className="text-white/60">/</span>
          <span className="text-white font-medium">Lowongan Diluar</span>
        </nav>
      </div>

      <div className="relative z-10 p-8 lg:p-14 min-h-[500px] md:min-h-[600px] flex items-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full max-w-[1440px] mx-auto">
          {/* Main Content */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md w-fit">
              <Globe className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-semibold tracking-wide">
                Peluang Karir Internasional
              </span>
            </div>

            <h1 className="text-2xl md:text-[44px] font-bold text-white leading-[34px] md:leading-[54px]">
              Temukan Karir Impianmu <br />
              di <span className="text-gold-base">Jepang & Korea</span>
            </h1>

            <p className="text-gold-base text-xl md:text-[28px] font-bold leading-[27px] md:leading-[38px] max-w-xl">
              Jelajahi ratusan lowongan eksklusif dari top perusahaan dan
              mulailah perjalanan profesionalmu di luar negeri.
            </p>

            {/* Statistics */}
            <div className="flex gap-6 mt-2">
              <div className="flex flex-col">
                <span className="text-3xl lg:text-4xl font-black text-gold-base">
                  {totalLowongan}
                </span>
                <span className="text-white/80 text-sm font-medium">
                  Total Lowongan
                </span>
              </div>
              <div className="w-px bg-white/20" />
              <div className="flex flex-col">
                <span className="text-3xl lg:text-4xl font-black text-gold-base">
                  {openLowongan}
                </span>
                <span className="text-white/80 text-sm font-medium">
                  Lowongan Aktif
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-4 flex flex-col sm:flex-row gap-2 bg-white/15 backdrop-blur-lg border border-white/30 p-2.5 rounded-2xl w-full max-w-2xl shadow-lg">
              <div className="relative flex-1 flex items-center">
                <svg
                  className="absolute left-4 w-5 h-5 text-white/80"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari posisi, perusahaan atau kota..."
                  className="w-full h-12 pl-12 pr-4 bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-0 text-base font-medium"
                />
              </div>
              <button className="h-12 px-8 bg-white text-[#C33149] font-extrabold rounded-xl hover:bg-neutral-50 transition-all duration-300 shadow-md flex-shrink-0 active:scale-95">
                Cari Lowongan
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative min-h-[300px]">
            <div className="absolute inset-0 bg-white/10 blur-[60px] rounded-full w-3/4 mx-auto mix-blend-overlay" />
            <div className="relative z-10 w-full max-w-[420px] h-[300px] flex items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <svg
                  className="w-48 h-48 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 2.25c-2.998 0-5.74 1.1-7.843 2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                  />
                </svg>
              </div>

              {/* Floating Icons */}
              <div
                className="absolute top-8 right-12 animate-bounce"
                style={{ animationDelay: '0s', animationDuration: '3s' }}
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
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
              </div>

              <div
                className="absolute bottom-12 left-8 animate-bounce"
                style={{ animationDelay: '1s', animationDuration: '3s' }}
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
