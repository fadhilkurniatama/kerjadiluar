'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { StepCard } from './components';
import { useCaraDaftarList } from '../../hooks/cara-daftar/hook';
import Link from 'next/link';

export const CaraDaftarModule: FC = (): ReactElement => {
  const { data: response } = useCaraDaftarList();
  const steps = response?.data ?? [];

  return (
    <BaseLayout title="Cara Daftar">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-yellow-400 rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 border-2 border-white rounded-full" />
        </div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-red-base/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Panduan Lengkap
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Cara Daftar di{' '}
            <span className="text-yellow-400">Kerjadiluar.id</span>
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed mb-8">
            Ikuti langkah-langkah mudah berikut untuk memulai perjalanan karir
            Anda di Jepang. Proses pendaftaran dirancang sederhana dan cepat.
          </p>

          {/* CTA Button */}
          <Link
            href="/auth/register"
            className="inline-block bg-yellow-400 text-neutral-900 font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-yellow-300 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Daftar Sekarang →
          </Link>
        </div>
      </section>

      {/* Steps Timeline Section */}
      <section className="w-full bg-neutral-50 py-20 px-6">
        <div className="max-w-[900px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-neutral-900 text-3xl font-extrabold mb-4">
              8 Langkah Mudah
            </h2>
            <p className="text-neutral-600 text-[15px] max-w-[600px] mx-auto">
              Dari pendaftaran hingga penempatan kerja, kami dampingi setiap
              langkah perjalanan Anda.
            </p>
          </div>

          {/* Timeline Steps */}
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
            <p className="text-neutral-600 text-[14px] mb-6 max-w-[500px] mx-auto">
              Jangan tunda lagi! Daftar sekarang dan mulai perjalanan karir
              impian Anda di Jepang bersama kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="inline-block bg-red-base text-white font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-crimson-base transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Daftar Sekarang
              </Link>
              <Link
                href="/pilihan-paket"
                className="inline-block bg-white text-red-base border-2 border-red-base font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-red-base hover:text-white transition-all duration-200"
              >
                Lihat Paket
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
