'use client';

import { FC, ReactElement } from 'react';
import { RekrutmenKerjasamaHeroSection, RekrutmenKerjasamaCard } from './components';
import { useRekrutmenKerjasamaList } from '../../hooks/rekrutmen-kerjasama/hook';

const RekrutmenKerjasamaModule: FC = (): ReactElement => {
  const { data, isLoading } = useRekrutmenKerjasamaList();

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 py-8">
      <RekrutmenKerjasamaHeroSection />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-neutral-200 p-6 animate-pulse">
              <div className="h-6 bg-neutral-200 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-neutral-200 rounded w-1/2 mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-neutral-200 rounded w-full"></div>
                <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
                <div className="h-4 bg-neutral-200 rounded w-4/6"></div>
              </div>
            </div>
          ))}
        </div>
      ) : data?.data && data.data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {data.data.map((item) => (
            <RekrutmenKerjasamaCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-[300px]">
          <p className="text-neutral-400 text-center">Tidak ada data rekrutmen tersedia</p>
        </div>
      )}
    </div>
  );
};

export default RekrutmenKerjasamaModule;
