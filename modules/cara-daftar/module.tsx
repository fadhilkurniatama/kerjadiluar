'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { StepCard } from './components';
import { useCaraDaftarList } from '../../hooks/cara-daftar/hook';
import Link from 'next/link';
import { ClipboardList } from 'lucide-react';

export const CaraDaftarModule: FC = (): ReactElement => {
  const { data: response } = useCaraDaftarList();
  const steps = response?.data ?? [];

  return (
    <BaseLayout title="Cara Daftar">
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

          <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                <ClipboardList className="w-4 h-4" /> Panduan Lengkap
              </div>

              <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                Cara Daftar di <br />
                Kerjadiluar.id
              </h1>

              <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-8 drop-shadow-md">
                Ikuti langkah-langkah mudah berikut untuk memulai perjalanan karir Anda di Jepang & Korea.
              </p>

              <Link
                href="/auth/register"
                className="inline-block bg-yellow-400 text-neutral-900 font-bold text-sm px-8 py-3 rounded-xl hover:bg-yellow-300 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Daftar Sekarang →
              </Link>
            </div>
          </div>
        </div>

        {/* Steps Timeline Section */}
        <div className="container mx-auto px-4 py-16 max-w-7xl">
          <div className="max-w-[900px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
                8 Langkah Mudah
              </h2>
              <p className="text-neutral-600 text-base max-w-[600px] mx-auto">
                Dari pendaftaran hingga penempatan kerja, kami dampingi setiap langkah perjalanan Anda.
              </p>
            </div>

            <div className="space-y-0">
              {steps.map((step) => (
                <StepCard key={step.id} {...step} />
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-lg border-2 border-red-base/10">
              <h3 className="text-neutral-900 text-2xl font-extrabold mb-3">
                Siap Memulai?
              </h3>
              <p className="text-neutral-600 text-sm mb-6 max-w-[500px] mx-auto">
                Jangan tunda lagi! Daftar sekarang dan mulai perjalanan karir impian Anda bersama kami.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/auth/register"
                  className="inline-block bg-red-base text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-crimson-base transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Daftar Sekarang
                </Link>
                <Link
                  href="/pilihan-paket"
                  className="inline-block bg-white text-red-base border-2 border-red-base font-bold text-sm px-8 py-3 rounded-xl hover:bg-red-base hover:text-white transition-all duration-200"
                >
                  Lihat Paket
                </Link>
              </div>
            </div>
          </div>
        </div>

        <LayoutFooter />
      </div>
    </BaseLayout>
  );
};
