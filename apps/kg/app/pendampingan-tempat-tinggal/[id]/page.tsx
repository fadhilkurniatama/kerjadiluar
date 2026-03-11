'use client';

import { FC, ReactElement } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import { AkomodasiData } from '../../../hooks/pendampingan-tempat-tinggal/constant';
import {
  FaHome,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaWhatsapp,
  FaFlag,
  FaUsers,
} from 'react-icons/fa';
import Link from 'next/link';

const AkomodasiDetailPage: FC = (): ReactElement => {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  // Find akomodasi by id
  const akomodasi = AkomodasiData.find((item) => item.id === id);

  if (!akomodasi) {
    return (
      <BaseLayout title="Tidak Ditemukan">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-900 mb-4">
              Akomodasi Tidak Ditemukan
            </h1>
            <Link
              href="/pendampingan-tempat-tinggal"
              className="text-red-base hover:underline"
            >
              Kembali ke Daftar Akomodasi
            </Link>
          </div>
        </div>
      </BaseLayout>
    );
  }

  const typeColors = {
    Asrama: 'bg-blue-100 text-blue-700 border-blue-300',
    Apartemen: 'bg-purple-100 text-purple-700 border-purple-300',
    'Share House': 'bg-green-100 text-green-700 border-green-300',
  };

  const getAvailabilityBadge = () => {
    if (akomodasi.availableUnits === 0) {
      return { text: 'Habis', color: 'bg-red-500 text-white' };
    } else if (akomodasi.availableUnits <= 10) {
      return {
        text: `${akomodasi.availableUnits} unit tersedia`,
        color: 'bg-orange-500 text-white',
      };
    } else {
      return {
        text: `${akomodasi.availableUnits} unit tersedia`,
        color: 'bg-green-500 text-white',
      };
    }
  };

  const availabilityBadge = getAvailabilityBadge();

  const handleBooking = () => {
    const message = encodeURIComponent(
      `Halo, saya tertarik untuk booking ${akomodasi.name} di ${akomodasi.city}, ${akomodasi.country}. Bisa minta informasi lebih lanjut?`
    );
    window.open(`https://wa.me/6285183004001?text=${message}`, '_blank');
  };

  return (
    <BaseLayout title={akomodasi.name}>
      {/* Breadcrumb */}
      <section className="w-full bg-neutral-100 py-4 px-6 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2 text-[13px]">
            <Link
              href="/pendampingan-tempat-tinggal"
              className="text-neutral-600 hover:text-red-base transition-colors"
            >
              Pendampingan Tempat Tinggal
            </Link>
            <span className="text-neutral-400">/</span>
            <span className="text-neutral-900 font-semibold">
              {akomodasi.name}
            </span>
          </div>
        </div>
      </section>

      {/* Header Section */}
      <section className="w-full bg-white py-12 px-6 border-b-2 border-neutral-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div className="flex-1">
              {/* Type Badge */}
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full border mb-4 ${
                  typeColors[akomodasi.type]
                }`}
              >
                <FaHome className="w-3 h-3" />
                {akomodasi.type}
              </span>

              {/* Name */}
              <h1 className="text-4xl font-extrabold text-neutral-900 mb-4">
                {akomodasi.name}
              </h1>

              {/* Location */}
              <div className="flex items-center gap-2 text-neutral-600 text-[15px] mb-6">
                <FaFlag className="text-red-base" />
                <span>
                  {akomodasi.city}, {akomodasi.country}
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-gradient-to-br from-red-base to-crimson-base text-white rounded-2xl p-6 shadow-xl min-w-[280px]">
              {akomodasi.isFree ? (
                <>
                  <div className="text-4xl font-extrabold mb-2">Gratis</div>
                  <p className="text-white/80 text-[13px]">
                    {akomodasi.priceNote}
                  </p>
                  <span className="inline-block bg-green-400 text-white text-[10px] font-bold px-3 py-1 rounded-full mt-3">
                    GRATIS
                  </span>
                </>
              ) : (
                <>
                  <div className="text-4xl font-extrabold mb-2">
                    {akomodasi.monthlyPrice}
                  </div>
                  <p className="text-white/80 text-[13px]">
                    {akomodasi.priceNote}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Info Grid Section */}
      <section className="w-full bg-neutral-50 py-12 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Tipe */}
            <div className="bg-white rounded-xl p-6 border-2 border-neutral-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <FaHome className="text-red-base w-5 h-5" />
                <h3 className="text-neutral-500 font-semibold text-[12px] uppercase">
                  Tipe
                </h3>
              </div>
              <p className="text-neutral-900 font-bold text-[18px]">
                {akomodasi.type}
              </p>
            </div>

            {/* Lokasi */}
            <div className="bg-white rounded-xl p-6 border-2 border-neutral-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <FaMapMarkerAlt className="text-red-base w-5 h-5" />
                <h3 className="text-neutral-500 font-semibold text-[12px] uppercase">
                  Lokasi
                </h3>
              </div>
              <p className="text-neutral-900 font-bold text-[18px]">
                {akomodasi.city}
              </p>
              <p className="text-neutral-600 text-[13px]">
                {akomodasi.country}
              </p>
            </div>

            {/* Kapasitas */}
            <div className="bg-white rounded-xl p-6 border-2 border-neutral-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <FaUsers className="text-red-base w-5 h-5" />
                <h3 className="text-neutral-500 font-semibold text-[12px] uppercase">
                  Kapasitas
                </h3>
              </div>
              <p className="text-neutral-900 font-bold text-[18px]">
                {akomodasi.capacity}
              </p>
            </div>

            {/* Ketersediaan */}
            <div className="bg-white rounded-xl p-6 border-2 border-neutral-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <FaHome className="text-red-base w-5 h-5" />
                <h3 className="text-neutral-500 font-semibold text-[12px] uppercase">
                  Ketersediaan
                </h3>
              </div>
              <span
                className={`inline-block text-[13px] font-bold px-4 py-2 rounded-full ${availabilityBadge.color}`}
              >
                {availabilityBadge.text}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-8 border-2 border-neutral-200 shadow-sm mb-12">
            <h2 className="text-2xl font-extrabold text-neutral-900 mb-4">
              Deskripsi
            </h2>
            <p className="text-neutral-700 text-[15px] leading-relaxed">
              {akomodasi.description}
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="bg-white rounded-2xl p-8 border-2 border-neutral-200 shadow-sm mb-12">
            <h2 className="text-2xl font-extrabold text-neutral-900 mb-6">
              Fasilitas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {akomodasi.facilities.map((facility, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-neutral-50 rounded-xl p-4 border border-neutral-200"
                >
                  <FaCheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                  <span className="text-neutral-800 font-medium text-[14px]">
                    {facility}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleBooking}
              disabled={akomodasi.availableUnits === 0}
              className={`flex items-center justify-center gap-2 px-8 py-4 text-[15px] font-bold rounded-xl transition-all duration-200 shadow-lg ${
                akomodasi.availableUnits === 0
                  ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                  : 'bg-green-500 text-white hover:bg-green-600 hover:shadow-xl'
              }`}
            >
              <FaWhatsapp className="w-5 h-5" />
              {akomodasi.availableUnits === 0
                ? 'Tidak Tersedia'
                : 'Ajukan Booking'}
            </button>

            <Link
              href="/pendampingan-tempat-tinggal"
              className="flex items-center justify-center gap-2 bg-white border-2 border-red-base text-red-base px-8 py-4 text-[15px] font-bold rounded-xl hover:bg-red-base hover:text-white transition-all duration-200 shadow-lg"
            >
              <FaArrowLeft className="w-4 h-4" />
              Kembali
            </Link>
          </div>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};

export default AkomodasiDetailPage;
