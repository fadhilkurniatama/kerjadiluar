'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';

export const Footer: FC = (): ReactElement => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-pink-50 to-white border-t border-neutral-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-[66px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Halaman */}
          <div>
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Halaman</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/lowongan-diluar"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Lowongan Diluar
                </Link>
              </li>
              <li>
                <Link
                  href="/program-persiapan"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Program Persiapan
                </Link>
              </li>
              <li>
                <Link
                  href="/solusi-lengkap"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Solusi Lengkap
                </Link>
              </li>
              <li>
                <Link
                  href="/pilihan-paket"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Pilihan Paket
                </Link>
              </li>
              <li>
                <Link
                  href="/cara-daftar"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Cara Daftar
                </Link>
              </li>
              <li>
                <Link
                  href="/beranda"
                  className="text-neutral-600 hover:text-[#C33149] transition"
                >
                  Beranda
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-[#C33149] mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="text-neutral-600">+62 818 9004 002</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-[#C33149] mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-neutral-600">+62 21 28590052</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-[#C33149] mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-neutral-600">kerjadiluar@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Alamat */}
          <div>
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Alamat</h3>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-[#C33149] mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Utama</p>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Jl. Raya Cirendeu No.6h, Tangerang Selatan 15419
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-600 text-sm">
            {currentYear} - www.kerjadiluar.id - Hak Cipta Dilindungi
          </p>
          <div className="flex gap-6">
            <Link
              href="/terms-of-use"
              className="text-neutral-600 hover:text-[#C33149] text-sm transition"
            >
              Terms of use
            </Link>
            <Link
              href="/privacy-policy"
              className="text-neutral-600 hover:text-[#C33149] text-sm transition"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
