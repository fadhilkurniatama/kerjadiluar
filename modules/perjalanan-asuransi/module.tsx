'use client';

import { FC, Fragment, ReactElement } from 'react';
import { usePaketAsuransiList, usePerjalananList } from '../../hooks/perjalanan-asuransi/hook';
import {
  Header,
  HeroSection,
  CardPerjalanan,
  CardAsuransi,
  CTAKonsultasi,
  Footer,
} from './components';

export const PerjalananAsuransiModule: FC = (): ReactElement => {
  const { data: asuransiResponse, isLoading: asuransiLoading } = usePaketAsuransiList();
  const { data: perjalananResponse, isLoading: perjalananLoading } = usePerjalananList();
  const paketAsuransi = asuransiResponse?.data ?? [];
  const perjalananList = perjalananResponse?.data ?? [];

  return (
    <Fragment>
      <Header />
      <HeroSection />

      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
        <div className="max-w-7xl mx-auto space-y-16">
          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-neutral-800 mb-2">Paket Perjalanan Tersedia</h2>
              <p className="text-neutral-600">Pilih paket perjalanan yang sesuai dengan kebutuhan Anda</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {perjalananLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-64 rounded-3xl bg-gray-200 animate-pulse" />
                ))
              ) : perjalananList.length === 0 ? (
                <p className="col-span-full text-center text-gray-400 py-10">Belum ada paket perjalanan tersedia.</p>
              ) : (
                perjalananList.map((perjalanan: any) => (
                  <CardPerjalanan key={perjalanan.id} data={perjalanan} />
                ))
              )}
            </div>
          </section>

          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-neutral-800 mb-2">Paket Asuransi Perjalanan</h2>
              <p className="text-neutral-600">Lindungi perjalanan Anda dengan asuransi terpercaya</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {asuransiLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-64 rounded-3xl bg-gray-200 animate-pulse" />
                ))
              ) : paketAsuransi.length === 0 ? (
                <p className="col-span-full text-center text-gray-400 py-10">Belum ada paket asuransi tersedia.</p>
              ) : (
                paketAsuransi.map((asuransi) => (
                  <CardAsuransi key={asuransi.id} data={asuransi} />
                ))
              )}
            </div>
          </section>

          <section>
            <CTAKonsultasi />
          </section>
        </div>
      </main>

      <Footer />
    </Fragment>
  );
};

