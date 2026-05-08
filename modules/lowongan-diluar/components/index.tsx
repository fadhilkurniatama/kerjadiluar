'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { TLowonganDiluar } from '../../../hooks/lowongan-diluar/type';
import { formatGaji } from '../../../hooks/lowongan-diluar/constant';

export { HeroSection } from './HeroSection';
export { FilterSection } from './FilterSection';
export { SkeletonCard } from './SkeletonCard';
export { EmptyState } from './EmptyState';
export { Pagination } from './Pagination';
export { LoadMoreButton } from './LoadMoreButton';
export { Footer } from './Footer';

interface CardLowonganDiluarProps {
  data: TLowonganDiluar;
}

export const CardLowonganDiluar: FC<CardLowonganDiluarProps> = ({
  data,
}): ReactElement => {
  const {
    judul,
    perusahaan,
    negara,
    kota,
    gajiMin,
    mataUang,
    tipeKontrak,
    status,
    deadline,
    kategori,
  } = data;

  const isOpen = status === 'open';
  const isJepang = negara === 'Jepang';

  return (
    <div
      className={`group flex flex-col sm:flex-row bg-[#FCF9F2] rounded-[24px] overflow-hidden border-2 border-[#C33149] hover:border-[#C33149] transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(195,49,73,0.4)] hover:-translate-y-1.5 ${
        !isOpen ? 'opacity-60 grayscale-[30%]' : ''
      }`}
    >
      {/* Left Panel - Visual/Persona Side */}
      <Link
        href={`/lowongan-diluar/detail/${data.id}`}
        className="w-full sm:w-[42%] bg-[#C33149] p-6 lg:p-8 relative flex flex-col items-center text-center overflow-hidden shrink-0"
      >
        {/* Vintage borders */}
        <div className="absolute inset-2 border-[1.5px] border-white/25 rounded-[16px] pointer-events-none"></div>
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/70"></div>
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/70"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/70"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/70"></div>

        {/* Company Initials Avatar */}
        <div className="w-16 h-16 bg-[#C33149] rounded-full flex justify-center items-center text-3xl font-black text-white mb-6 border-[3px] border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.15)] relative z-10">
          {perusahaan.charAt(0)}
        </div>

        <div className="uppercase tracking-[0.2em] text-white/70 text-[10px] font-bold mb-3 relative z-10">
          {kategori}
        </div>

        <h3
          className="font-extrabold text-white text-[22px] lg:text-[26px] leading-[1.1] mb-5 relative z-10"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {judul}
        </h3>

        <p className="text-[#FCF9F2]/90 text-sm font-medium tracking-wide mt-auto pt-4 relative z-10 border-t border-white/20 w-3/4">
          <span className="opacity-70 text-[9px] uppercase tracking-widest block mb-1">
            Company
          </span>
          {perusahaan}
        </p>
      </Link>

      {/* Right Panel - Content/Details Side */}
      <div className="flex-1 p-6 lg:p-8 relative min-w-0 flex flex-col justify-between">
        {/* Subtle separating line on desktop */}
        <div className="absolute left-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-[#C33149]/20 to-transparent hidden sm:block"></div>

        <div>
          {/* Top block */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex flex-col">
              <p
                className="text-[10px] font-bold text-[#C33149]/70 uppercase tracking-[0.15em] mb-1.5 flex items-center gap-1.5"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Est. Pendapatan
              </p>
              <p className="text-xl font-black text-[#C33149] leading-none shrink-0 tracking-tight">
                {formatGaji(gajiMin, 0, mataUang).replace(' - ', '')}{' '}
                <span className="text-[10px] font-bold text-[#C33149]/60 uppercase tracking-widest ml-1">
                  Limit
                </span>
              </p>
            </div>
            <div
              className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-widest rounded-md border-2 shrink-0 ${
                isOpen
                  ? 'text-[#10b981] border-[#10b981]/40 bg-[#10b981]/10'
                  : 'text-neutral-500 border-neutral-300 bg-neutral-100'
              }`}
            >
              {isOpen ? 'Buka' : 'Tutup'}
            </div>
          </div>

          {/* Persona Data Grid */}
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
            <div className="flex flex-col border-l-[3px] border-[#C33149]/30 pl-3">
              <span
                className="text-[9px] uppercase font-bold text-[#C33149]/60 tracking-[0.1em] mb-1.5"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Needs (Lokasi)
              </span>
              <span className="text-sm font-bold text-neutral-800 leading-snug">
                {kota}, {negara} {isJepang ? '🇯🇵' : '🇰🇷'}
              </span>
            </div>
            <div className="flex flex-col border-l-[3px] border-[#C33149]/30 pl-3">
              <span
                className="text-[9px] uppercase font-bold text-[#C33149]/60 tracking-[0.1em] mb-1.5"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Dev (Kontrak)
              </span>
              <span className="text-sm font-bold text-neutral-800 leading-snug">
                {tipeKontrak}
              </span>
            </div>
            <div className="flex flex-col border-l-[3px] border-[#C33149]/30 pl-3">
              <span
                className="text-[9px] uppercase font-bold text-[#C33149]/60 tracking-[0.1em] mb-1.5"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Deal Killers (Batas)
              </span>
              <span className="text-sm font-black text-[#C33149] leading-snug">
                {deadline ? new Date(deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
              </span>
            </div>
            <div className="flex flex-col border-l-[3px] border-[#C33149]/30 pl-3">
              <span
                className="text-[9px] uppercase font-bold text-[#C33149]/60 tracking-[0.1em] mb-1.5"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Point Of Contact
              </span>
              <span className="text-sm font-bold text-neutral-800 leading-snug">
                {kategori} Dept.
              </span>
            </div>
          </div>
        </div>

        {/* Action Bottom */}
        <div className="pt-5 border-t border-[#C33149]/15 flex justify-between items-center mt-auto gap-3">
          <Link
            href={`/lowongan-diluar/detail/${data.id}`}
            className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-[0.15em] text-neutral-600 hover:text-[#C33149] transition-all"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Deskripsi
          </Link>
          <Link
            href={isOpen ? `/lowongan-diluar/apply/${data.id}` : '#'}
            className={`flex items-center gap-2 font-black text-[11px] uppercase tracking-[0.2em] transition-transform ${
              isOpen
                ? 'text-[#C33149] group-hover:translate-x-2 cursor-pointer'
                : 'text-neutral-400 cursor-not-allowed'
            }`}
            onClick={(e) => !isOpen && e.preventDefault()}
          >
            Apply Now
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};
