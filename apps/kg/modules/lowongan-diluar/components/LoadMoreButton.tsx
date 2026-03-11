'use client';

import { FC, ReactElement } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

interface LoadMoreButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  hasMore: boolean;
  currentCount: number;
  totalCount: number;
}

export const LoadMoreButton: FC<LoadMoreButtonProps> = ({
  onClick,
  isLoading = false,
  hasMore,
  currentCount,
  totalCount,
}): ReactElement => {
  if (!hasMore) {
    return (
      <div className="text-center py-8">
        <p className="text-neutral-500 font-medium">
          Menampilkan semua {totalCount} lowongan
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-12">
      <p className="text-neutral-600 font-medium">
        Menampilkan {currentCount} dari {totalCount} lowongan
      </p>
      <button
        onClick={onClick}
        disabled={isLoading}
        className="flex items-center gap-3 px-8 py-4 bg-white text-red-base border-2 border-red-base rounded-xl font-bold hover:bg-red-base hover:text-white transition-all shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Memuat...
          </>
        ) : (
          <>
            Muat Lebih Banyak
            <ChevronDown className="w-5 h-5" />
          </>
        )}
      </button>
    </div>
  );
};
