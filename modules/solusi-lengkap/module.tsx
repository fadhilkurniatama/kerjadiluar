'use client';

import { FC, ReactElement } from 'react';
import { useSolusiLengkapList } from '../../hooks/solusi-lengkap/hook';
import { SolutionCard } from './components';
import { BaseLayout } from '../../components';

export const SolusiLengkapModule: FC = (): ReactElement => {
  const { data: response } = useSolusiLengkapList();
  const solusiList = response?.data ?? [];

  return (
    <BaseLayout>
      <div className="bg-pink-100 dark:bg-neutral-900">
        <main className="relative bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-pink-900 py-16 md:py-24 px-0 overflow-hidden">
          {/* Japanese Theme Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Mount Fuji */}
            <svg
              className="absolute bottom-0 right-0 w-1/2 h-auto opacity-20"
              viewBox="0 0 800 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M400 100L600 400H200L400 100Z"
                fill="#FFB3BA"
                opacity="0.6"
              />
              <path d="M400 100L550 400H250L400 100Z" fill="#FFC9CC" />
              <path
                d="M380 120L420 120L430 140L410 140L400 130L390 140L370 140L380 120Z"
                fill="white"
                opacity="0.8"
              />
            </svg>

            {/* Pagoda */}
            <svg
              className="absolute bottom-0 left-10 w-32 h-64 opacity-20"
              viewBox="0 0 100 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="35" y="180" width="30" height="20" fill="#FFB3BA" />
              <path d="M20 180L80 180L75 165L25 165Z" fill="#FFC9CC" />
              <rect x="40" y="155" width="20" height="10" fill="#FFB3BA" />
              <path d="M25 155L75 155L70 140L30 140Z" fill="#FFC9CC" />
              <rect x="42" y="130" width="16" height="10" fill="#FFB3BA" />
              <path d="M30 130L70 130L65 115L35 115Z" fill="#FFC9CC" />
              <rect x="44" y="105" width="12" height="10" fill="#FFB3BA" />
              <path d="M35 105L65 105L60 90L40 90Z" fill="#FFC9CC" />
              <rect x="46" y="80" width="8" height="10" fill="#FFB3BA" />
              <path d="M40 80L60 80L55 65L45 65Z" fill="#FFC9CC" />
              <circle cx="50" cy="60" r="5" fill="#FFB3BA" />
            </svg>

            {/* Cherry Blossoms - Top Left */}
            <svg
              className="absolute top-0 left-0 w-64 h-64 opacity-30"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 50Q50 30 100 40T200 50"
                stroke="#8B4513"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M50 30Q70 50 80 70"
                stroke="#8B4513"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M120 45Q140 60 150 80"
                stroke="#8B4513"
                strokeWidth="2"
                fill="none"
              />
              <g transform="translate(40, 25)">
                <circle cx="0" cy="0" r="4" fill="#FFB3D9" />
                <circle cx="6" cy="2" r="4" fill="#FFC9E0" />
                <circle cx="3" cy="7" r="4" fill="#FFB3D9" />
                <circle cx="-3" cy="7" r="4" fill="#FFC9E0" />
                <circle cx="-6" cy="2" r="4" fill="#FFB3D9" />
                <circle cx="0" cy="3" r="2" fill="#FFE5F0" />
              </g>
              <g transform="translate(75, 65)">
                <circle cx="0" cy="0" r="3" fill="#FFB3D9" />
                <circle cx="5" cy="1" r="3" fill="#FFC9E0" />
                <circle cx="2" cy="5" r="3" fill="#FFB3D9" />
                <circle cx="-2" cy="5" r="3" fill="#FFC9E0" />
                <circle cx="-5" cy="1" r="3" fill="#FFB3D9" />
              </g>
              <g transform="translate(145, 75)">
                <circle cx="0" cy="0" r="3" fill="#FFB3D9" />
                <circle cx="5" cy="1" r="3" fill="#FFC9E0" />
                <circle cx="2" cy="5" r="3" fill="#FFB3D9" />
                <circle cx="-2" cy="5" r="3" fill="#FFC9E0" />
                <circle cx="-5" cy="1" r="3" fill="#FFB3D9" />
              </g>
            </svg>

            {/* Cherry Blossoms - Top Right */}
            <svg
              className="absolute top-0 right-0 w-80 h-80 opacity-30"
              viewBox="0 0 250 250"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M250 60Q200 40 150 50T0 60"
                stroke="#8B4513"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M200 40Q180 60 170 85"
                stroke="#8B4513"
                strokeWidth="2.5"
                fill="none"
              />
              <path
                d="M130 55Q110 70 100 95"
                stroke="#8B4513"
                strokeWidth="2.5"
                fill="none"
              />
              <path
                d="M80 58Q60 75 50 100"
                stroke="#8B4513"
                strokeWidth="2"
                fill="none"
              />
              <g transform="translate(210, 35)">
                <circle cx="0" cy="0" r="5" fill="#FFB3D9" />
                <circle cx="7" cy="2" r="5" fill="#FFC9E0" />
                <circle cx="4" cy="8" r="5" fill="#FFB3D9" />
                <circle cx="-4" cy="8" r="5" fill="#FFC9E0" />
                <circle cx="-7" cy="2" r="5" fill="#FFB3D9" />
                <circle cx="0" cy="4" r="2.5" fill="#FFE5F0" />
              </g>
              <g transform="translate(165, 80)">
                <circle cx="0" cy="0" r="4" fill="#FFB3D9" />
                <circle cx="6" cy="2" r="4" fill="#FFC9E0" />
                <circle cx="3" cy="7" r="4" fill="#FFB3D9" />
                <circle cx="-3" cy="7" r="4" fill="#FFC9E0" />
                <circle cx="-6" cy="2" r="4" fill="#FFB3D9" />
              </g>
              <g transform="translate(95, 90)">
                <circle cx="0" cy="0" r="4" fill="#FFB3D9" />
                <circle cx="6" cy="2" r="4" fill="#FFC9E0" />
                <circle cx="3" cy="7" r="4" fill="#FFB3D9" />
                <circle cx="-3" cy="7" r="4" fill="#FFC9E0" />
                <circle cx="-6" cy="2" r="4" fill="#FFB3D9" />
              </g>
              <g transform="translate(45, 95)">
                <circle cx="0" cy="0" r="3" fill="#FFB3D9" />
                <circle cx="5" cy="1" r="3" fill="#FFC9E0" />
                <circle cx="2" cy="5" r="3" fill="#FFB3D9" />
                <circle cx="-2" cy="5" r="3" fill="#FFC9E0" />
                <circle cx="-5" cy="1" r="3" fill="#FFB3D9" />
              </g>
            </svg>

            {/* Floating Petals */}
            <div className="absolute top-20 left-1/4 w-3 h-3 bg-pink-300 rounded-full opacity-40 animate-float"></div>
            <div className="absolute top-40 left-1/3 w-2 h-2 bg-pink-200 rounded-full opacity-30 animate-float-delay-1"></div>
            <div className="absolute top-32 right-1/3 w-2.5 h-2.5 bg-pink-300 rounded-full opacity-35 animate-float-delay-2"></div>
            <div className="absolute top-60 right-1/4 w-2 h-2 bg-pink-200 rounded-full opacity-30 animate-float"></div>
          </div>

          {/* Animated Blobs */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200 dark:bg-rose-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-300 dark:bg-pink-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

          <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
            {/* Header Section */}
            <header className="text-center mb-16 md:mb-24">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm md:text-base mb-4 block">
                Alur Perjalanan Karir Anda
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight mb-6">
                Solusi Lengkap <br className="hidden md:block" /> Pendaftaran
                Hingga Keberangkatan
              </h1>
              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto font-medium">
                Kami mendampingi setiap langkah Anda. Dari persiapan awal,
                pelatihan intensif, hingga Anda berhasil berangkat dan bekerja
                di luar negeri.
              </p>
            </header>

            {/* Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
              {solusiList.map((item, index) => (
                <SolutionCard key={index} {...item} />
              ))}
            </div>

            {/* Bottom Call to Action Section */}
            <section className="mt-24 md:mt-32 mb-24 bg-gradient-to-r flex flex-col md:flex-row items-center justify-between from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10 md:w-2/3 text-center md:text-left mb-8 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md">
                  Siap Memulai Perjalanan Karir Anda?
                </h2>
                <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-2xl">
                  Jangan tunda lagi. Bergabunglah dengan program persiapan kerja
                  luar negeri terbaik dari Kerjadiluar sekarang juga.
                </p>
              </div>
              <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
                <button className="bg-white text-blue-700 hover:bg-neutral-100 hover:scale-105 active:scale-95 transition-all px-8 py-4 rounded-full font-bold shadow-xl flex items-center gap-3 text-lg">
                  Mulai Daftar
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </button>
              </div>

              {/* Background Decorations */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-900 opacity-20 rounded-full blur-3xl -ml-20 -mb-20"></div>
            </section>
          </div>

          {/* Footer */}
          <footer className="relative bg-pink-100 dark:bg-neutral-800 mt-32 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
                {/* Company Info & Social Media */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8 8L8 32L16 28L16 12L8 8Z" fill="#2563EB" />
                      <path d="M16 12L16 28L24 24L24 8L16 12Z" fill="#3B82F6" />
                      <path d="M24 8L24 24L32 20L32 4L24 8Z" fill="#60A5FA" />
                      <path
                        d="M28 16L32 14L32 20L28 22L28 16Z"
                        fill="#93C5FD"
                      />
                    </svg>
                    <span
                      className="text-2xl font-bold tracking-wide"
                      style={{ color: '#6B7280' }}
                    >
                      KERJADILUAR
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-neutral-700 hover:bg-indigo-600 hover:text-white rounded-lg flex items-center justify-center transition-all shadow-sm text-neutral-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-neutral-700 hover:bg-indigo-600 hover:text-white rounded-lg flex items-center justify-center transition-all shadow-sm text-neutral-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-neutral-700 hover:bg-indigo-600 hover:text-white rounded-lg flex items-center justify-center transition-all shadow-sm text-neutral-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-neutral-700 hover:bg-indigo-600 hover:text-white rounded-lg flex items-center justify-center transition-all shadow-sm text-neutral-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-neutral-700 hover:bg-indigo-600 hover:text-white rounded-lg flex items-center justify-center transition-all shadow-sm text-neutral-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Halaman & Kontak */}
                <div className="grid grid-cols-2 gap-8">
                  {/* Halaman */}
                  <div>
                    <h3 className="text-base font-bold text-neutral-800 dark:text-white mb-4">
                      Halaman
                    </h3>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Lowongan Diluar
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Program Persiapan
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Solusi Lengkap
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Pilihan Paket
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Cara Daftar
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          Beranda
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Kontak */}
                  <div>
                    <h3 className="text-base font-bold text-neutral-800 dark:text-white mb-4">
                      Kontak
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 text-sm">
                        <svg
                          className="w-4 h-4 flex-shrink-0"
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
                        <span>082183004401</span>
                      </li>
                      <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 text-sm">
                        <svg
                          className="w-4 h-4 flex-shrink-0"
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
                        <span>+62 21 58900109</span>
                      </li>
                      <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 text-sm">
                        <svg
                          className="w-4 h-4 flex-shrink-0"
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
                        <span>kerjadiluar@gmail.com</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Alamat */}
                <div>
                  <h3 className="text-base font-bold text-neutral-800 dark:text-white mb-4">
                    Alamat
                  </h3>
                  <div className="space-y-3">
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      <span className="font-semibold">Utama :</span> Jl. Raya
                      Cirendeu No.51, Tangerang Selatan 15419
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="border-t border-pink-200 dark:border-neutral-700 pt-6 mt-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-neutral-600 dark:text-neutral-400 text-xs text-center md:text-left">
                    2025 - www.kerjadiluar.id - Hak Cipta Dilindungi
                  </p>
                  <div className="flex gap-6">
                    <a
                      href="#"
                      className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-xs"
                    >
                      Terms of use
                    </a>
                    <a
                      href="#"
                      className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-xs"
                    >
                      Privacy policy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </BaseLayout>
  );
};
