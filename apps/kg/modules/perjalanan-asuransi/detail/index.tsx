'use client';

import { FC, ReactElement } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Plane,
  MapPin,
  Calendar,
  ArrowLeft,
  Clock,
  Shield,
  CheckCircle2,
  FileText,
  Briefcase,
} from 'lucide-react';
import { DUMMY_PERJALANAN_ASURANSI } from '../../../hooks/perjalanan-asuransi/constant';
import { Header, Footer } from '../components';

export const PerjalananAsuransiDetailModule: FC = (): ReactElement => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const perjalanan = DUMMY_PERJALANAN_ASURANSI.find((item) => item.id === id);

  if (!perjalanan) {
    return (
      <>
        <Header />
        <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-neutral-800 mb-4">
              Paket perjalanan tidak ditemukan
            </h1>
            <button
              onClick={() => router.push('/perjalanan-asuransi')}
              className="px-6 py-3 bg-[#C33149] text-white rounded-xl font-semibold hover:bg-[#9c2739] transition"
            >
              Kembali ke Daftar Paket
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  };

  const handleBooking = () => {
    router.push(`/perjalanan-asuransi/booking/${perjalanan.id}`);
  };

  const handleKembali = () => {
    router.push('/perjalanan-asuransi');
  };

  return (
    <>
      <Header />
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <button
            onClick={handleKembali}
            className="flex items-center gap-2 text-neutral-600 hover:text-[#C33149] transition mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Daftar Paket
          </button>

          {/* Detail Header */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg mb-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                {/* Route */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#C33149] to-[#9c2739] rounded-xl flex items-center justify-center shadow-lg">
                    <Plane className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900">
                      {perjalanan.rute.dari} → {perjalanan.rute.ke}
                    </h1>
                    <p className="text-neutral-600 mt-1">
                      {perjalanan.maskapai}
                    </p>
                  </div>
                </div>

                {/* Badge & Class */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-bold ${
                      perjalanan.badgeType === 'Termasuk Paket'
                        ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
                        : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                    }`}
                  >
                    {perjalanan.badgeType}
                  </span>
                  <span className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm font-semibold">
                    {perjalanan.kelas}
                  </span>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-br from-[#C33149]/10 to-gold-base/10 rounded-2xl p-6 mb-6">
                  <p className="text-sm text-neutral-600 mb-2">
                    Estimasi Biaya
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-[#C33149]">
                      {formatCurrency(perjalanan.estimasiBiaya.min)}
                    </span>
                    <span className="text-neutral-500">-</span>
                    <span className="text-2xl font-bold text-neutral-700">
                      {formatCurrency(perjalanan.estimasiBiaya.max)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Card */}
              <div className="lg:w-80 bg-gradient-to-br from-neutral-50 to-white rounded-2xl p-6 border-2 border-neutral-200 shadow-md">
                <h3 className="text-lg font-bold text-neutral-800 mb-4">
                  Informasi Keberangkatan
                </h3>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#C33149]" />
                    <div>
                      <p className="text-xs text-neutral-500">Tanggal</p>
                      <p className="text-sm font-semibold text-neutral-800">
                        {formatDate(perjalanan.tanggalKeberangkatan)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#C33149]" />
                    <div>
                      <p className="text-xs text-neutral-500">Durasi</p>
                      <p className="text-sm font-semibold text-neutral-800">
                        {perjalanan.durasiPenerbangan}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleBooking}
                  className="w-full py-4 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all active:scale-95"
                >
                  Booking Sekarang
                </button>
              </div>
            </div>
          </div>

          {/* Detail Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Rute Detail */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#C33149]" />
                Detail Rute
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">
                      Keberangkatan
                    </p>
                    <p className="text-lg font-bold text-neutral-800">
                      {perjalanan.rute.dari}
                    </p>
                  </div>
                  <Plane className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">Tujuan</p>
                    <p className="text-lg font-bold text-neutral-800">
                      {perjalanan.rute.ke}
                    </p>
                  </div>
                  <MapPin className="w-6 h-6 text-gold-base" />
                </div>
              </div>
            </div>

            {/* Asuransi */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#C33149]" />
                Perlindungan Asuransi
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Asuransi Perjalanan
                    </p>
                    <p className="text-sm text-neutral-600">
                      Perlindungan selama perjalanan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Asuransi Kesehatan
                    </p>
                    <p className="text-sm text-neutral-600">
                      Perlindungan kesehatan di luar negeri
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Asuransi Bagasi
                    </p>
                    <p className="text-sm text-neutral-600">
                      Perlindungan kehilangan bagasi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Persiapan Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Dokumen yang Diperlukan */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#C33149]" />
                Dokumen yang Diperlukan
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">Paspor</p>
                    <p className="text-sm text-neutral-600">
                      Masa berlaku minimal 6 bulan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">Visa</p>
                    <p className="text-sm text-neutral-600">
                      Sesuai negara tujuan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">KTP & KK</p>
                    <p className="text-sm text-neutral-600">
                      Fotocopy dan asli
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Surat Keterangan Sehat
                    </p>
                    <p className="text-sm text-neutral-600">
                      Dari dokter atau klinik
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">Pas Foto</p>
                    <p className="text-sm text-neutral-600">
                      4x6 background putih (6 lembar)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Persiapan Keberangkatan */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#C33149]" />
                Persiapan Keberangkatan
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Medical Check-up
                    </p>
                    <p className="text-sm text-neutral-600">
                      Pemeriksaan kesehatan lengkap
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">Vaksinasi</p>
                    <p className="text-sm text-neutral-600">
                      Sesuai persyaratan negara tujuan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Pelatihan Bahasa
                    </p>
                    <p className="text-sm text-neutral-600">
                      Bahasa Jepang/Korea dasar
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Orientasi Budaya
                    </p>
                    <p className="text-sm text-neutral-600">
                      Pemahaman budaya negara tujuan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-800">
                      Persiapan Mental
                    </p>
                    <p className="text-sm text-neutral-600">
                      Konseling pra-keberangkatan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-white rounded-2xl p-6 shadow-md mt-6">
            <h3 className="text-xl font-bold text-neutral-800 mb-4">
              Informasi Tambahan
            </h3>
            <div className="prose prose-neutral max-w-none">
              <p className="text-neutral-700 leading-relaxed">
                Paket perjalanan ini mencakup tiket pesawat {perjalanan.kelas}{' '}
                dengan maskapai {perjalanan.maskapai}. Harga yang tertera adalah
                estimasi dan dapat berubah sewaktu-waktu tergantung ketersediaan
                dan waktu pemesanan.
              </p>
              <p className="text-neutral-700 leading-relaxed mt-4">
                {perjalanan.badgeType === 'Termasuk Paket'
                  ? 'Asuransi perjalanan sudah termasuk dalam paket ini.'
                  : 'Asuransi perjalanan dapat ditambahkan dengan biaya tambahan.'}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};
