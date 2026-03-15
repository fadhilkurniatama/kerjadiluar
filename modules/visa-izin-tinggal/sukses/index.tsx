'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import Link from 'next/link';
import { CheckCircle, ArrowLeft, Home } from 'lucide-react';

export const SuksesVisaModule: FC = (): ReactElement => {
  return (
    <BaseLayout title="Pengajuan Berhasil">
      <section className="w-full bg-gradient-to-br from-green-50 to-green-100 py-20 px-6 min-h-screen flex items-center">
        <div className="max-w-[700px] mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8 flex justify-center">
            <div className="bg-green-500 rounded-full p-6 shadow-2xl animate-bounce">
              <CheckCircle className="w-20 h-20 text-white" />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-green-900 text-4xl md:text-5xl font-extrabold mb-4">
            ✅ Pengajuan Berhasil Dikirim!
          </h1>
          <p className="text-green-800 text-[18px] leading-relaxed mb-8">
            Terima kasih telah mengajukan visa melalui Kerjadiluar.id. Tim kami
            akan segera menghubungi Anda dalam <strong>1x24 jam</strong> untuk
            proses verifikasi dan langkah selanjutnya.
          </p>

          {/* Info Box */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-200 mb-8 text-left">
            <h2 className="text-green-900 font-bold text-[18px] mb-4">
              Langkah Selanjutnya:
            </h2>
            <ul className="space-y-3 text-green-800 text-[15px]">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span>Periksa email Anda untuk konfirmasi pengajuan</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span>
                  Siapkan dokumen-dokumen yang diperlukan sesuai jenis visa
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span>
                  Tim kami akan menghubungi Anda untuk jadwal konsultasi gratis
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span>
                  Jika ada pertanyaan, hubungi kami melalui WhatsApp atau email
                </span>
              </li>
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-bold text-[15px] px-8 py-4 rounded-xl hover:bg-green-600 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Home className="w-5 h-5" />
              Kembali ke Beranda
            </Link>
            <Link
              href="/visa-izin-tinggal"
              className="inline-flex items-center justify-center gap-2 bg-white text-green-700 border-2 border-green-500 font-bold text-[15px] px-8 py-4 rounded-xl hover:bg-green-50 transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              Lihat Visa Lainnya
            </Link>
          </div>

          {/* Contact Info */}
          <div className="mt-12 pt-8 border-t-2 border-green-200">
            <p className="text-green-700 text-[14px] mb-3">
              Butuh bantuan segera?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6285183004001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-semibold text-[14px]"
              >
                📱 WhatsApp: 085183004001
              </a>
              <span className="hidden sm:inline text-green-300">|</span>
              <a
                href="mailto:kerjadiluar@gmail.com"
                className="text-green-600 hover:text-green-700 font-semibold text-[14px]"
              >
                ✉️ Email: kerjadiluar@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
