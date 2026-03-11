'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { ContactCard, FAQItem, ContactForm } from './components';
import { ContactMethods, FAQData } from '../../hooks/hubungi-kami/constant';

export const HubungiKamiModule: FC = (): ReactElement => {
  return (
    <BaseLayout title="Hubungi Kami">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-base/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Hubungi Kami
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Ada Pertanyaan?{' '}
            <span className="text-yellow-400">Kami Siap Membantu</span>
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            Tim kami siap menjawab semua pertanyaan Anda. Konsultasi gratis,
            tanpa tekanan. Hubungi kami melalui berbagai channel yang tersedia.
          </p>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-neutral-900 text-3xl font-extrabold mb-3">
              Pilih Cara Menghubungi
            </h2>
            <p className="text-neutral-600 text-[15px]">
              Pilih channel komunikasi yang paling nyaman untuk Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ContactMethods.map((method) => (
              <ContactCard key={method.id} {...method} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ Section */}
      <section className="w-full bg-neutral-50 py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-neutral-900 text-2xl font-extrabold mb-3">
                  Kirim Pesan
                </h2>
                <p className="text-neutral-600 text-[14px]">
                  Isi form di bawah ini dan tim kami akan menghubungi Anda dalam
                  1x24 jam.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-neutral-100">
                <ContactForm />
              </div>
            </div>

            {/* FAQ */}
            <div>
              <div className="mb-8">
                <h2 className="text-neutral-900 text-2xl font-extrabold mb-3">
                  Pertanyaan Umum
                </h2>
                <p className="text-neutral-600 text-[14px]">
                  Temukan jawaban untuk pertanyaan yang sering diajukan
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-neutral-100">
                {FAQData.map((faq) => (
                  <FAQItem key={faq.id} {...faq} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-[800px] mx-auto">
          <div className="bg-gradient-to-br from-red-base to-crimson-base rounded-2xl p-8 text-center text-white shadow-xl">
            <div className="text-4xl mb-4">🕐</div>
            <h3 className="text-2xl font-extrabold mb-3">Jam Operasional</h3>
            <div className="space-y-2 text-[15px]">
              <p>
                <span className="font-bold">Senin - Jumat:</span> 09:00 - 17:00
                WIB
              </p>
              <p>
                <span className="font-bold">Sabtu:</span> 09:00 - 14:00 WIB
              </p>
              <p>
                <span className="font-bold">Minggu & Libur:</span> Tutup
              </p>
            </div>
            <p className="mt-6 text-[13px] text-white/80">
              * Untuk pertanyaan mendesak di luar jam operasional, silakan kirim
              email atau WhatsApp. Kami akan merespons sesegera mungkin.
            </p>
          </div>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};
