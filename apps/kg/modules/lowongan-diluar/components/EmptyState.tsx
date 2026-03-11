'use client';

import { FC, ReactElement } from 'react';
import { Search, FilterX } from 'lucide-react';

interface EmptyStateProps {
  hasActiveFilters: boolean;
  onReset: () => void;
}

export const EmptyState: FC<EmptyStateProps> = ({
  hasActiveFilters,
  onReset,
}): ReactElement => {
  return (
    <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-neutral-100 shadow-sm text-center">
      <div className="w-32 h-32 bg-gradient-to-br from-red-50 to-red-100 rounded-full flex items-center justify-center mb-6 relative">
        <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-20"></div>
        {hasActiveFilters ? (
          <FilterX className="w-16 h-16 text-red-400 relative z-10" />
        ) : (
          <Search className="w-16 h-16 text-red-400 relative z-10" />
        )}
      </div>

      <h3 className="text-2xl font-bold text-neutral-800 mb-3">
        {hasActiveFilters
          ? 'Tidak ada lowongan yang sesuai'
          : 'Belum Ada Lowongan'}
      </h3>

      <p className="text-neutral-500 max-w-md mb-6 leading-relaxed">
        {hasActiveFilters
          ? 'Coba sesuaikan kata kunci atau hapus beberapa filter untuk menemukan lebih banyak peluang kerja.'
          : 'Saat ini belum ada lowongan yang tersedia. Silakan cek kembali nanti atau hubungi kami untuk informasi lebih lanjut.'}
      </p>

      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-3 bg-red-base text-white rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          <FilterX className="w-5 h-5" />
          Hapus Semua Filter
        </button>
      )}
    </div>
  );
};
