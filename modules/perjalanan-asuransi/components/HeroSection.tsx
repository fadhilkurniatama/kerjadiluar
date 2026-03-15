'use client';

import { FC, ReactElement } from 'react';
import { Plane } from 'lucide-react';
import Image from 'next/image';

export const HeroSection: FC = (): ReactElement => {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image - Full Cover */}
      <Image
        width={1920}
        height={1080}
        src="/images/background-japan.png"
        alt="hero-background"
        className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
        priority={true}
      />
      {/* Overlay to hide watermark at bottom right */}
      <div className="absolute bottom-0 right-0 w-64 h-24 bg-gradient-to-l from-[#4a1f2e] via-[#4a1f2e]/80 to-transparent z-[2]" />

      <div className="relative z-10 px-4 lg:px-[66px] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <Plane className="w-4 h-4 text-gold-base" />
              <span className="text-white text-sm font-semibold tracking-wide">
                Perjalanan & Asuransi
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl">
              Paket Perjalanan Lengkap dengan{' '}
              <span className="text-gold-base">Asuransi Terjamin</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              Temukan paket perjalanan terbaik ke berbagai destinasi dengan
              perlindungan asuransi komprehensif untuk perjalanan Anda yang aman
              dan nyaman.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-4">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-black text-gold-base">50+</span>
                <span className="text-white/80 text-sm font-medium mt-1">
                  Rute Tersedia
                </span>
              </div>
              <div className="w-px bg-white/20" />
              <div className="flex flex-col items-center">
                <span className="text-4xl font-black text-gold-base">15+</span>
                <span className="text-white/80 text-sm font-medium mt-1">
                  Maskapai Partner
                </span>
              </div>
              <div className="w-px bg-white/20" />
              <div className="flex flex-col items-center">
                <span className="text-4xl font-black text-gold-base">100%</span>
                <span className="text-white/80 text-sm font-medium mt-1">
                  Asuransi Terjamin
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
