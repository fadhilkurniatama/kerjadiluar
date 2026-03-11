'use client';

import { FC, ReactElement } from 'react';
import { Globe2, Clock, Calendar, CheckCircle, XCircle } from 'lucide-react';
import {
  TNegara,
  TKontrak,
  TStatus,
} from '../../../hooks/lowongan-diluar/constant';

interface FilterSectionProps {
  filterNegara: TNegara | 'Semua';
  filterKontrak: TKontrak | 'Semua';
  filterStatus: TStatus | 'Semua';
  sortBy: 'terbaru' | 'gaji';
  onFilterNegaraChange: (value: TNegara | 'Semua') => void;
  onFilterKontrakChange: (value: TKontrak | 'Semua') => void;
  onFilterStatusChange: (value: TStatus | 'Semua') => void;
  onSortChange: (value: 'terbaru' | 'gaji') => void;
  onReset: () => void;
  resultCount: number;
  hasActiveFilters: boolean;
}

export const FilterSection: FC<FilterSectionProps> = ({
  filterNegara,
  filterKontrak,
  filterStatus,
  sortBy,
  onFilterNegaraChange,
  onFilterKontrakChange,
  onFilterStatusChange,
  onSortChange,
  onReset,
  resultCount,
  hasActiveFilters,
}): ReactElement => {
  return (
    <section className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
      <div className="flex flex-col gap-4 w-full">
        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {/* Negara Chips */}
          <button
            onClick={() =>
              onFilterNegaraChange(filterNegara === 'Semua' ? 'Semua' : 'Semua')
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              filterNegara === 'Semua'
                ? 'bg-neutral-100 text-neutral-600 border-2 border-neutral-200'
                : 'bg-neutral-50 text-neutral-500 border-2 border-transparent hover:border-neutral-200'
            }`}
          >
            Semua Negara
          </button>
          <button
            onClick={() =>
              onFilterNegaraChange(
                filterNegara === 'Jepang' ? 'Semua' : 'Jepang'
              )
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterNegara === 'Jepang'
                ? 'bg-[#C33149] text-white border-2 border-[#C33149]'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-[#C33149]'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            Jepang
          </button>
          <button
            onClick={() =>
              onFilterNegaraChange(filterNegara === 'Korea' ? 'Semua' : 'Korea')
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterNegara === 'Korea'
                ? 'bg-[#C33149] text-white border-2 border-[#C33149]'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-[#C33149]'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            Korea
          </button>

          <div className="w-px bg-neutral-200 mx-1" />

          {/* Kontrak Chips */}
          <button
            onClick={() =>
              onFilterKontrakChange(
                filterKontrak === 'Full-time' ? 'Semua' : 'Full-time'
              )
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterKontrak === 'Full-time'
                ? 'bg-[#C33149] text-white border-2 border-[#C33149]'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-[#C33149]'
            }`}
          >
            <Clock className="w-4 h-4" />
            Full-time
          </button>
          <button
            onClick={() =>
              onFilterKontrakChange(
                filterKontrak === 'Part-time' ? 'Semua' : 'Part-time'
              )
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterKontrak === 'Part-time'
                ? 'bg-[#C33149] text-white border-2 border-[#C33149]'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-[#C33149]'
            }`}
          >
            <Clock className="w-4 h-4" />
            Part-time
          </button>
          <button
            onClick={() =>
              onFilterKontrakChange(
                filterKontrak === 'Contract' ? 'Semua' : 'Contract'
              )
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterKontrak === 'Contract'
                ? 'bg-[#C33149] text-white border-2 border-[#C33149]'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-[#C33149]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Contract
          </button>

          <div className="w-px bg-neutral-200 mx-1" />

          {/* Status Chips */}
          <button
            onClick={() =>
              onFilterStatusChange(filterStatus === 'open' ? 'Semua' : 'open')
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterStatus === 'open'
                ? 'bg-green-500 text-white border-2 border-green-500'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-green-500'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            Buka
          </button>
          <button
            onClick={() =>
              onFilterStatusChange(
                filterStatus === 'closed' ? 'Semua' : 'closed'
              )
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              filterStatus === 'closed'
                ? 'bg-neutral-500 text-white border-2 border-neutral-500'
                : 'bg-neutral-50 text-neutral-700 border-2 border-neutral-200 hover:border-neutral-500'
            }`}
          >
            <XCircle className="w-4 h-4" />
            Tutup
          </button>
        </div>

        {/* Sorting & Reset */}
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-sm font-medium text-neutral-600">Urutkan:</span>
          <button
            onClick={() => onSortChange('terbaru')}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              sortBy === 'terbaru'
                ? 'bg-[#C33149] text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            Terbaru
          </button>
          <button
            onClick={() => onSortChange('gaji')}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              sortBy === 'gaji'
                ? 'bg-[#C33149] text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            Gaji Tertinggi
          </button>

          {hasActiveFilters && (
            <>
              <div className="w-px h-6 bg-neutral-200" />
              <button
                onClick={onReset}
                className="px-4 py-1.5 flex items-center gap-2 rounded-lg text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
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
                Reset Filter
              </button>
            </>
          )}
        </div>
      </div>

      <div className="w-full md:w-auto shrink-0">
        <span className="text-sm font-semibold text-neutral-500 bg-neutral-100 px-4 py-2 rounded-lg whitespace-nowrap">
          <span className="text-[#C33149]">{resultCount}</span> Lowongan
        </span>
      </div>
    </section>
  );
};
