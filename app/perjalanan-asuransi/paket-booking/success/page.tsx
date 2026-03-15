'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowRight, Calendar, Shield, Building2 } from 'lucide-react';
import { Suspense } from 'react';

function SuccessPaketContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paket = searchParams.get('paket') || '';
  const provider = searchParams.get('provider') || '';
  const date = searchParams.get('date') || '';

  const formatDate = (dateString: string): string => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  };

  return (
    <main className="bg-gradient-to-br from-green-50 via-white to-neutral-50 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Success Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-30 animate-pulse" />
            <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-2xl">
              <CheckCircle2 className="w-14 h-14 text-white" strokeWidth={3} />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-neutral-200 text-center">
          <h1 className="text-3xl lg:text-4xl font-black text-neutral-900 mb-4">
            Pembelian Berhasil!
          </h1>
          <p className="text-lg text-neutral-600 mb-8">
            Terima kasih telah melakukan pembelian Asuransi. Kami akan mengirimkan
            polis dan detail asuransi ke email Anda.
          </p>

          {/* Booking Details */}
          <div className="bg-gradient-to-br from-neutral-50 to-white rounded-2xl p-6 mb-8 border border-neutral-200">
            <h2 className="text-lg font-bold text-neutral-800 mb-4">
              Detail Asuransi
            </h2>
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#C33149]" />
                <div>
                  <p className="text-xs text-neutral-500">Nama Paket</p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {paket}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-[#C33149]" />
                <div>
                  <p className="text-xs text-neutral-500">Provider</p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {provider}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#C33149]" />
                <div>
                  <p className="text-xs text-neutral-500">Tanggal Mulai</p>
                  <p className="text-sm font-semibold text-neutral-800">
                    {formatDate(date)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Langkah Selanjutnya:</span> Tim
              kami akan menghubungi Anda dalam 1x24 jam untuk konfirmasi
              pembayaran dan penerbitan polis.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.push('/perjalanan-asuransi')}
              className="flex-1 py-4 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              Lihat Program Lainnya
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push('/beranda')}
              className="flex-1 py-4 bg-white border-2 border-neutral-300 text-neutral-700 font-bold rounded-xl hover:bg-neutral-50 transition-all active:scale-95"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <p className="text-center text-sm text-neutral-500 mt-6">
          Butuh bantuan? Hubungi kami di{' '}
          <a
            href="mailto:kerjadiluar@gmail.com"
            className="text-[#C33149] font-semibold hover:underline"
          >
            kerjadiluar@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}

export default function PaketSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">Loading...</div>
        </div>
      }
    >
      <SuccessPaketContent />
    </Suspense>
  );
}
