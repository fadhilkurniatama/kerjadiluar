'use client';

import { FC, ReactElement } from 'react';
import { RekrutmenKerjasamaCard } from './components';
import { useRekrutmenKerjasamaList } from '../../hooks/rekrutmen-kerjasama/hook';
import { LayoutFooter } from '@/components/footer';
import { Handshake, Building2, Users, Globe } from 'lucide-react';

const STATS = [
  { value: '10+', label: 'Mitra Perusahaan', icon: <Building2 className="w-8 h-8 text-blue-400" /> },
  { value: '5', label: 'Negara Tujuan', icon: <Globe className="w-8 h-8 text-green-400" /> },
  { value: '500+', label: 'Penempatan', icon: <Users className="w-8 h-8 text-yellow-500" /> },
];

const RekrutmenKerjasamaModule: FC = (): ReactElement => {
  const { data, isLoading } = useRekrutmenKerjasamaList();

  return (
    <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

        <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
              <Handshake className="w-4 h-4" /> Rekrutmen & Kerjasama
            </div>

            <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
              Peluang Kerjasama dengan <br />
              Perusahaan Luar Negeri
            </h1>

            <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-12 drop-shadow-md">
              Temukan informasi rekrutmen dan kerjasama dengan perusahaan terpercaya di Jepang & Korea.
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
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      <LayoutFooter />
    </div>
  );
};

export default RekrutmenKerjasamaModule;
