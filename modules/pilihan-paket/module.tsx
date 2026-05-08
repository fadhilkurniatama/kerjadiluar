'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { PricingCard, FeatureComparisonTable } from './components';
import { FeatureComparisonData } from '../../hooks/pilihan-paket/constant';
import { usePilihanPaketList } from '../../hooks/pilihan-paket/hook';
import { Package } from 'lucide-react';

export const PilihPaketModule: FC = (): ReactElement => {
  const { data: response } = usePilihanPaketList();
  const paketList = response?.data ?? [];

  return (
    <BaseLayout title="Pilihan Paket">
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

          <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                <Package className="w-4 h-4" /> Pilihan Paket
              </div>

              <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                Pilih Jalur Terbaik Menuju <br />
                Karir di Jepang & Korea
              </h1>

              <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-6 drop-shadow-md">
                Mau mulai dari nol atau sudah siap kerja? Semua ada jalurnya. Kami bantu sampai kamu tembus kerja di Jepang & Korea.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="container mx-auto px-4 py-16 max-w-7xl">
          <p className="text-center text-neutral-500 text-[13px] uppercase font-bold tracking-widest mb-12">
            Transparan · Terpercaya · Terjangkau
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {paketList.map((paket) => (
              <PricingCard key={paket.id} {...paket} />
            ))}
          </div>

          <p className="text-center text-neutral-400 text-[13px] mt-12">
            Butuh info lebih lanjut?{' '}
            <a
              href="/customer-care"
              className="text-red-base font-semibold hover:underline transition-all"
            >
              Hubungi tim kami
            </a>{' '}
            — konsultasi gratis, tanpa tekanan.
          </p>
        </div>

        {/* Feature Comparison Table Section */}
        <section className="w-full bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-neutral-900 text-3xl font-extrabold mb-3">
                Perbandingan Fitur Paket
              </h2>
              <p className="text-neutral-600 text-base max-w-[600px] mx-auto">
                Lihat detail perbandingan fitur dari setiap paket untuk membantu Anda memilih yang paling sesuai
              </p>
            </div>

            <FeatureComparisonTable data={FeatureComparisonData} />
          </div>
        </section>

        <LayoutFooter />
      </div>
    </BaseLayout>
  );
};
