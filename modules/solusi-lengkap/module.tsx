'use client';

import { FC, ReactElement } from 'react';
import { useSolusiLengkapList } from '../../hooks/solusi-lengkap/hook';
import { SolutionCard, SolutionCardSkeleton } from './components';
import { BaseLayout } from '../../components';
import { LayoutFooter } from '@/components/footer';
import { Compass, FileText, Plane, Shield } from 'lucide-react';
import Link from 'next/link';

const STATS = [
  { value: '8', label: 'Tahapan Lengkap', icon: <FileText className="w-8 h-8 text-blue-400" /> },
  { value: '100%', label: 'Pendampingan', icon: <Shield className="w-8 h-8 text-green-400" /> },
  { value: '2', label: 'Negara Tujuan', icon: <Plane className="w-8 h-8 text-yellow-500" /> },
];

export const SolusiLengkapModule: FC = (): ReactElement => {
  const { data: response, isLoading } = useSolusiLengkapList();
  const solusiList = response?.data ?? [];

  return (
    <BaseLayout>
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

          <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                <Compass className="w-4 h-4" /> Alur Perjalanan Karir
              </div>

              <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                Solusi Lengkap <br />
                Pendaftaran Hingga Keberangkatan
              </h1>

              <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-12 drop-shadow-md">
                Kami mendampingi setiap langkah Anda. Dari persiapan awal, pelatihan intensif, hingga berhasil bekerja di luar negeri.
              </p>

              <div className="flex flex-wrap lg:flex-nowrap gap-4">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="flex-1 min-w-[200px] flex items-center gap-4 bg-black/20 backdrop-blur-md border border-white/20 hover:bg-black/30 transition-colors rounded-[24px] px-6 py-4 shadow-xl">
                    <div className="text-3xl flex-shrink-0">{stat.icon}</div>
                    <div className="flex flex-col">
                      <span className="text-white font-black text-xl leading-none mb-1">{stat.value}</span>
                      <span className="text-white/80 text-[10px] sm:text-[11px] font-semibold leading-none tracking-widest uppercase">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SolutionCardSkeleton key={i} />
              ))}
            </div>
          ) : solusiList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solusiList.map((item, index) => (
                <SolutionCard key={index} {...item} />
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center min-h-[300px]">
              <p className="text-neutral-400 text-center">Belum ada data solusi tersedia</p>
            </div>
          )}

          {/* CTA Section */}
          <section className="mt-16 bg-gradient-to-r flex flex-col md:flex-row items-center justify-between from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-900 opacity-20 rounded-full blur-3xl -ml-20 -mb-20"></div>

            <div className="relative z-10 md:w-2/3 text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md">
                Siap Memulai Perjalanan Karir Anda?
              </h2>
              <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-2xl">
                Bergabunglah dengan program persiapan kerja luar negeri terbaik dari Kerjadiluar sekarang juga.
              </p>
            </div>
            <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
              <Link href="/auth/register" className="bg-white text-blue-700 hover:bg-neutral-100 hover:scale-105 active:scale-95 transition-all px-8 py-4 rounded-full font-bold shadow-xl flex items-center gap-3 text-lg">
                Mulai Daftar
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </section>
        </div>

        <LayoutFooter />
      </div>
    </BaseLayout>
  );
};
