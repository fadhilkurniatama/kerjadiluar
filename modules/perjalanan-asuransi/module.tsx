'use client';

'use client';

import { FC, Fragment, ReactElement } from 'react';
import {
  DUMMY_PERJALANAN_ASURANSI,
  DUMMY_PAKET_ASURANSI,
} from '../../hooks/perjalanan-asuransi/constant';
import {
  Header,
  HeroSection,
  CardPerjalanan,
  CardAsuransi,
  CTAKonsultasi,
  Footer,
} from './components';

export const PerjalananAsuransiModule: FC = (): ReactElement => {
  return (
    <Fragment>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Main Content */}
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Paket Perjalanan Section */}
          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-neutral-800 mb-2">
                Paket Perjalanan Tersedia
              </h2>
              <p className="text-neutral-600">
                Pilih paket perjalanan yang sesuai dengan kebutuhan Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DUMMY_PERJALANAN_ASURANSI.map((perjalanan) => (
                <CardPerjalanan key={perjalanan.id} data={perjalanan} />
              ))}
            </div>
          </section>

          {/* Paket Asuransi Section */}
          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-neutral-800 mb-2">
                Paket Asuransi Perjalanan
              </h2>
              <p className="text-neutral-600">
                Lindungi perjalanan Anda dengan asuransi terpercaya
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DUMMY_PAKET_ASURANSI.map((asuransi) => (
                <CardAsuransi key={asuransi.id} data={asuransi} />
              ))}
            </div>
          </section>

          {/* CTA Konsultasi */}
          <section>
            <CTAKonsultasi />
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </Fragment>
  );
};
