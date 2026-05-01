'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { PricingCard, FeatureComparisonTable } from './components';
import { FeatureComparisonData } from '../../hooks/pilihan-paket/constant';
import { usePilihanPaketList } from '../../hooks/pilihan-paket/hook';

export const PilihPaketModule: FC = (): ReactElement => {
  const { data: response } = usePilihanPaketList();
  const paketList = response?.data ?? [];

  return (
    <BaseLayout title="Pilihan Paket">
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        {/* Background Image - Iconic Japan Scenery */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2000&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/70 via-neutral-800/60 to-red-base/75" />

        <div className="absolute top-0 right-0 w-96 h-96 bg-red-base/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Pilihan Paket
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Pilih Jalur Terbaik Menuju{' '}
            <span className="text-yellow-400">Karir di Jepang & Korea</span>
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            Mau mulai dari nol atau sudah siap kerja? Semua ada jalurnya. Kami
            bantu sampai kamu tembus kerja di Jepang & Korea — sesuai dengan
            pengalaman dan kesiapanmu.
          </p>
        </div>
      </section>

      <section className="w-full bg-neutral-100 py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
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
              href="/hubungi-kami"
              className="text-red-base font-semibold hover:underline transition-all"
            >
              Hubungi tim kami
            </a>{' '}
            — konsultasi gratis, tanpa tekanan.
          </p>
        </div>
      </section>

      {/* Feature Comparison Table Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-neutral-900 text-3xl font-extrabold mb-3">
              Perbandingan Fitur Paket
            </h2>
            <p className="text-neutral-600 text-[15px] max-w-[600px] mx-auto">
              Lihat detail perbandingan fitur dari setiap paket untuk membantu
              Anda memilih yang paling sesuai
            </p>
          </div>

          <FeatureComparisonTable data={FeatureComparisonData} />
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
