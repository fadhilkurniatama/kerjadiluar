'use client';

import { FC, ReactElement, useState } from 'react';
import { BaseLayout } from '../../../components';
import { WAWANCARA_DATA } from '../../../hooks/wawancara-persetujuan/constant';
import {
  Calendar as CalendarIcon,
  MapPin,
  User,
  ChevronRight,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface WawancaraKonfirmasiModuleProps {
  id: string;
}

export const WawancaraKonfirmasiModule: FC<WawancaraKonfirmasiModuleProps> = ({
  id,
}): ReactElement => {
  const router = useRouter();
  const wawancara = WAWANCARA_DATA.find((item) => item.id === id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
    agreement: false,
  });

  if (!wawancara) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              Data Tidak Ditemukan
            </h1>
            <Link
              href="/wawancara-persetujuan"
              className="text-pink-600 hover:text-pink-700 font-medium"
            >
              Kembali ke Daftar Wawancara
            </Link>
          </div>
        </div>
      </BaseLayout>
    );
  }

  const formatTanggal = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('id-ID', options);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  if (isSuccess) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900">
          <div className="flex items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl p-12 text-center">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
                Konfirmasi Berhasil!
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 mb-8 text-lg">
                Terima kasih telah mengkonfirmasi kehadiran Anda. Kami akan
                mengirimkan detail lebih lanjut melalui email.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/wawancara-persetujuan"
                  className="px-6 py-3 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-all font-medium"
                >
                  Kembali ke Daftar
                </Link>
                <Link
                  href={`/wawancara-persetujuan/${id}`}
                  className="px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg hover:from-pink-700 hover:to-red-700 transition-all font-bold shadow-lg"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="relative bg-pink-100 dark:bg-neutral-800 py-8 px-4 sm:px-6 lg:px-8 mt-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <svg
                      width="32"
                      height="32"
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
                    <span className="text-lg font-bold tracking-wide text-neutral-700 dark:text-neutral-300">
                      KERJADILUAR
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                      className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                      className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                      className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                      className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                      Halaman
                    </h3>
                    <ul className="space-y-1">
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Lowongan Diluar
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Program Persiapan
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Solusi Lengkap
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Pilihan Paket
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Cara Daftar
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                        >
                          Beranda
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                      Kontak
                    </h3>
                    <ul className="space-y-1">
                      <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                        📞 082183004401
                      </li>
                      <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                        📞 +62 21 58900109
                      </li>
                      <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                        ✉️ kerjadiluar@gmail.com
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                    Alamat
                  </h3>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300">
                    Utama : Jl. Raya Cirendeu No.51, Tangerang Selatan 15419
                  </p>
                </div>
              </div>

              <div className="border-t border-pink-200 dark:border-neutral-700 pt-4 mt-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                  <p className="text-neutral-600 dark:text-neutral-400 text-xs text-center md:text-left">
                    2025 - www.kerjadiluar.id - Hak Cipta Dilindungi
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 transition-colors text-xs"
                    >
                      Terms of use
                    </a>
                    <a
                      href="#"
                      className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 transition-colors text-xs"
                    >
                      Privacy policy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link
              href="/wawancara-persetujuan"
              className="text-neutral-600 dark:text-neutral-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              Jadwal Wawancara
            </Link>
            <ChevronRight className="w-4 h-4 text-neutral-400" />
            <Link
              href={`/wawancara-persetujuan/${id}`}
              className="text-neutral-600 dark:text-neutral-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              Detail Wawancara
            </Link>
            <ChevronRight className="w-4 h-4 text-neutral-400" />
            <span className="text-neutral-900 dark:text-neutral-50 font-medium">
              Konfirmasi Kehadiran
            </span>
          </nav>

          {/* Summary Card */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6">
              Ringkasan Wawancara
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{wawancara.logo}</span>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Perusahaan
                  </p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {wawancara.namaPerusahaan}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                  Posisi
                </p>
                <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                  {wawancara.posisi}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CalendarIcon className="w-5 h-5 text-pink-600 dark:text-pink-400 mt-1" />
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                    Tanggal & Waktu
                  </p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {formatTanggal(wawancara.tanggalWawancara)}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {wawancara.waktu}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-600 dark:text-pink-400 mt-1" />
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                    Lokasi
                  </p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {wawancara.lokasi}
                  </p>
                </div>
              </div>

              {wawancara.interviewer && (
                <div className="flex items-start gap-3 md:col-span-2">
                  <User className="w-5 h-5 text-pink-600 dark:text-pink-400 mt-1" />
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                      Pewawancara
                    </p>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                      {wawancara.interviewer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Confirmation Form */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6">
              Formulir Konfirmasi
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Nomor Telepon <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                  placeholder="08123456789"
                />
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tambahkan catatan atau pertanyaan jika ada"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreement"
                  name="agreement"
                  required
                  checked={formData.agreement}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 text-pink-600 border-neutral-300 rounded focus:ring-pink-500"
                />
                <label
                  htmlFor="agreement"
                  className="text-sm text-neutral-700 dark:text-neutral-300"
                >
                  Saya menyatakan bahwa informasi yang saya berikan adalah benar
                  dan saya berkomitmen untuk hadir pada waktu yang telah
                  ditentukan. <span className="text-red-500">*</span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-all font-medium"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Kembali
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg hover:from-pink-700 hover:to-red-700 transition-all font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      Konfirmasi Kehadiran
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative bg-pink-100 dark:bg-neutral-800 py-8 px-4 sm:px-6 lg:px-8 mt-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M8 8L8 32L16 28L16 12L8 8Z" fill="#2563EB" />
                    <path d="M16 12L16 28L24 24L24 8L16 12Z" fill="#3B82F6" />
                    <path d="M24 8L24 24L32 20L32 4L24 8Z" fill="#60A5FA" />
                    <path d="M28 16L32 14L32 20L28 22L28 16Z" fill="#93C5FD" />
                  </svg>
                  <span className="text-lg font-bold tracking-wide text-neutral-700 dark:text-neutral-300">
                    KERJADILUAR
                  </span>
                </div>
                <div className="flex gap-2">
                  <a
                    href="#"
                    className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                    className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                    className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                    className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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
                    className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors"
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

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                    Halaman
                  </h3>
                  <ul className="space-y-1">
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Lowongan Diluar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Program Persiapan
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Solusi Lengkap
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Pilihan Paket
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Cara Daftar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 transition-colors text-xs"
                      >
                        Beranda
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                    Kontak
                  </h3>
                  <ul className="space-y-1">
                    <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                      📞 082183004401
                    </li>
                    <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                      📞 +62 21 58900109
                    </li>
                    <li className="text-neutral-700 dark:text-neutral-300 text-xs">
                      ✉️ kerjadiluar@gmail.com
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2">
                  Alamat
                </h3>
                <p className="text-xs text-neutral-700 dark:text-neutral-300">
                  Utama : Jl. Raya Cirendeu No.51, Tangerang Selatan 15419
                </p>
              </div>
            </div>

            <div className="border-t border-pink-200 dark:border-neutral-700 pt-4 mt-4">
              <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                <p className="text-neutral-600 dark:text-neutral-400 text-xs text-center md:text-left">
                  2025 - www.kerjadiluar.id - Hak Cipta Dilindungi
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 transition-colors text-xs"
                  >
                    Terms of use
                  </a>
                  <a
                    href="#"
                    className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 transition-colors text-xs"
                  >
                    Privacy policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </BaseLayout>
  );
};
