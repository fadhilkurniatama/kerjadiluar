'use client';

import { FC, ReactElement } from 'react';
import { RekrutmenKerjasamaHeroSection } from './components';
import { useRekrutmenKerjasamaList } from '../../hooks/rekrutmen-kerjasama/hook';

const RekrutmenKerjasamaModule: FC = (): ReactElement => {
  const { data, isLoading } = useRekrutmenKerjasamaList();

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 py-8">
      <RekrutmenKerjasamaHeroSection />

      {isLoading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <p className="text-neutral-500">Memuat data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {/* TODO: Implement card list from data */}
          <p className="text-neutral-400 col-span-full text-center py-10">
            Daftar Rekrutmen &amp; Kerjasama akan ditampilkan di sini
          </p>
        </div>
      )}
    </div>
  );
};

export default RekrutmenKerjasamaModule;
