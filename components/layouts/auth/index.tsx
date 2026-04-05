'use client';

import Image from 'next/image';
import { FC, ReactElement, Suspense, useEffect, useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './index.css';

import { LoadingSpinner } from '@/components/atoms';
import Link from 'next/link';
import { TAuthLayoutProps } from '../../../types/layouts';
import { Globe, Briefcase, GraduationCap } from 'lucide-react';

const SliderLayout: FC = () => {
  return (
    <div className="sm:flex hidden flex-col justify-between lg:w-[45%] relative w-full min-h-[600px] bg-cover bg-center p-8" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(192,57,43,0.4) 0%, transparent 50%, rgba(216,27,96,0.25) 100%)' }} />

      {/* Logo */}
      <Link href={'/'} className="relative z-10">
        <Image
          src={'/images/logo-kerjadiluar-nav.png'}
          width={130}
          height={130}
          alt="Logo"
        />
      </Link>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-start">
        <h2 className="text-white text-2xl lg:text-3xl font-bold leading-tight mb-3">
          Raih Karir Impianmu<br />di Luar Negeri
        </h2>
        <p className="text-white/70 text-sm max-w-[320px] leading-relaxed">
          Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja.
        </p>
      </div>

      {/* Bottom features */}
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center gap-3 text-white/80 text-xs">
          <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
            <GraduationCap size={16} className="text-white" />
          </div>
          <span>Pelatihan bahasa & skill profesional</span>
        </div>
        <div className="flex items-center gap-3 text-white/80 text-xs">
          <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
            <Briefcase size={16} className="text-white" />
          </div>
          <span>Penempatan kerja ke Jepang & Korea</span>
        </div>
        <div className="flex items-center gap-3 text-white/80 text-xs">
          <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
            <Globe size={16} className="text-white" />
          </div>
          <span>10.000+ peserta telah berkarir global</span>
        </div>
      </div>
    </div>
  );
};

export const AuthLayout: FC<TAuthLayoutProps> = ({
  title,
  description,
  children,
  h = 'screen',
  error,
}): ReactElement => {
  const [getError, setError] = useState('');

  useEffect(() => {
    setError(error as string);
  }, [error]);

  return (
    <section
      className={`w-full flex justify-center items-center lg:py-10 lg:px-14 md:p-8 sm:p-6 ${
        h === 'full' ? 'h-full items-center' : 'lg:min-h-screen'
      }`}
      style={{ background: '#f5f3ee' }}
    >
      <section className="flex bg-white max-w-6xl w-full rounded-2xl shadow-xl flex-col lg:flex-row mx-auto min-h-screen sm:min-h-[600px] overflow-hidden">
        <SliderLayout />
        <div className="flex flex-col gap-y-6 items-center justify-center px-8 md:px-12 lg:px-14 py-10 w-full lg:w-[55%]">
          <Link href={'/'} className="sm:hidden self-start mb-2">
            <Image
              src={'/images/logo-kerjadiluar-nav.png'}
              width={110}
              height={110}
              alt="Logo"
            />
          </Link>
          <div className="flex flex-col w-full gap-y-1">
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900">
              {title}
            </h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">
              {description}
            </p>
          </div>
          <div className="flex flex-col w-full items-start justify-start relative">
            {getError && (
              <div className="bg-red-50 mb-4 text-red-600 w-full font-semibold text-sm p-4 rounded-xl border border-red-200 flex justify-between items-center">
                <p>{error}</p>
                <span
                  onClick={() => setError('')}
                  className="text-red-400 hover:text-red-600 cursor-pointer ml-3 text-lg leading-none"
                >
                  &times;
                </span>
              </div>
            )}
            {children}
          </div>
        </div>
      </section>
    </section>
  );
};
