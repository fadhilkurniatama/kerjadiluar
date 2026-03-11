'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Header: FC = (): ReactElement => {
  return (
    <header className="bg-[#C33149] px-4 lg:px-[66px] py-4 sticky top-0 z-50 shadow-md">
      <div className="flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link href="/beranda" className="flex items-center gap-3">
          <Image
            src="/images/logo-kerjadiluar-nav.png"
            alt="Kerjadiluar Logo"
            width={180}
            height={40}
            className="w-auto h-8 lg:h-10"
            priority
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/lowongan-diluar"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Lowongan Diluar
          </Link>
          <Link
            href="/program-persiapan"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Program Persiapan
          </Link>
          <Link
            href="/solusi-lengkap"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Solusi Lengkap
          </Link>
          <Link
            href="/pilihan-paket"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Pilihan Paket
          </Link>
          <Link
            href="/cara-daftar"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Cara Daftar
          </Link>
          <Link
            href="/beranda"
            className="text-white hover:text-gold-base transition-colors font-medium"
          >
            Beranda
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <span>Semua Fitur</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <button className="px-4 py-2 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#C33149] transition-colors">
            Masuk
          </button>
          <button className="px-4 py-2 bg-[#F4D03F] text-neutral-800 font-bold rounded-lg hover:bg-[#e5c230] transition-colors">
            Daftar
          </button>
        </div>
      </div>
    </header>
  );
};
