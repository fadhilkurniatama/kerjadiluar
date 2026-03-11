'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { FaCircleCheck, FaStar, FaCheck, FaXmark } from 'react-icons/fa6';
import {
  TPaketPricingItem,
  TFeatureComparison,
} from '../../../hooks/pilihan-paket/constant';

export const PricingCard: FC<TPaketPricingItem> = (props): ReactElement => {
  const {
    name,
    subName,
    price,
    priceNote,
    duration,
    isPopular,
    features,
    buttonText,
    buttonHref,
    showContactButton = false,
  } = props;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Halo, saya tertarik dengan ${name} - ${subName}. Bisa minta informasi lebih lanjut?`
    );
    window.open(`https://wa.me/6285183004001?text=${message}`, '_blank');
  };

  return (
    <div
      className={`relative flex flex-col h-full rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-2xl
        ${
          isPopular
            ? 'bg-red-base border-2 border-red-base ring-4 ring-red-base/30 scale-105'
            : 'bg-white border-2 border-neutral-200 hover:border-red-base'
        }`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-400 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md z-10">
          <FaStar className="text-white w-3 h-3" />
          <span>POPULER</span>
        </div>
      )}

      {/* Header */}
      <div
        className={`px-6 pt-8 pb-6 ${isPopular ? 'bg-red-base' : 'bg-white'}`}
      >
        <h3
          className={`text-[13px] font-semibold uppercase tracking-widest mb-1 ${
            isPopular ? 'text-white/80' : 'text-red-base'
          }`}
        >
          {name}
        </h3>
        <p
          className={`text-[15px] font-bold leading-snug mb-4 ${
            isPopular ? 'text-white' : 'text-neutral-800'
          }`}
        >
          {subName}
        </p>

        {/* Price */}
        <div className="mb-2">
          <span
            className={`text-3xl font-extrabold ${
              isPopular ? 'text-white' : 'text-neutral-900'
            }`}
          >
            {price}
          </span>
        </div>
        <p
          className={`text-[12px] ${
            isPopular ? 'text-white/70' : 'text-neutral-500'
          }`}
        >
          {priceNote}
        </p>

        {/* Duration */}
        <div
          className={`mt-4 inline-flex items-center gap-1 text-[12px] font-semibold px-3 py-1 rounded-full ${
            isPopular
              ? 'bg-white/20 text-white'
              : 'bg-red-base/10 text-red-base'
          }`}
        >
          <span>⏱</span>
          <span>{duration}</span>
        </div>
      </div>

      {/* Divider */}
      <div
        className={`h-px mx-6 ${isPopular ? 'bg-white/20' : 'bg-neutral-200'}`}
      />

      {/* Features */}
      <div
        className={`flex-1 px-6 py-6 ${isPopular ? 'bg-red-base' : 'bg-white'}`}
      >
        <p
          className={`text-[11px] font-bold uppercase tracking-widest mb-4 ${
            isPopular ? 'text-white/60' : 'text-neutral-400'
          }`}
        >
          Yang Kamu Dapatkan
        </p>
        <ul className="flex flex-col gap-y-3">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 text-[13px] font-medium ${
                isPopular ? 'text-white' : 'text-neutral-700'
              }`}
            >
              <FaCircleCheck
                className={`mt-0.5 w-4 h-4 shrink-0 ${
                  isPopular ? 'text-yellow-300' : 'text-red-base'
                }`}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Buttons */}
      <div
        className={`px-6 pb-8 pt-4 ${isPopular ? 'bg-red-base' : 'bg-white'}`}
      >
        <div className="flex flex-col gap-3">
          {/* Primary Button - Pilih Paket */}
          <Link
            href={buttonHref}
            className={`block w-full text-center py-3 px-6 text-[14px] font-bold rounded-xl transition-all duration-200 ${
              isPopular
                ? 'bg-white text-red-base hover:bg-yellow-400 hover:text-white shadow-md'
                : 'bg-red-base text-white hover:bg-yellow-400 shadow-md hover:shadow-lg'
            }`}
          >
            {buttonText}
          </Link>

          {/* Secondary Button - Hubungi Kami (only if showContactButton is true) */}
          {showContactButton && (
            <button
              onClick={handleWhatsApp}
              className={`block w-full text-center py-3 px-6 text-[14px] font-bold rounded-xl transition-all duration-200 border-2 ${
                isPopular
                  ? 'bg-transparent border-white text-white hover:bg-white hover:text-red-base'
                  : 'bg-transparent border-red-base text-red-base hover:bg-red-base hover:text-white'
              }`}
            >
              Hubungi Kami
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const FeatureComparisonTable: FC<{
  data: TFeatureComparison[];
}> = ({ data }): ReactElement => {
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[768px]">
        <table className="w-full bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200">
          {/* Table Header */}
          <thead>
            <tr className="bg-gradient-to-r from-red-base to-crimson-base text-white">
              <th className="py-4 px-6 text-left font-bold text-[14px] uppercase tracking-wide">
                Fitur
              </th>
              <th className="py-4 px-6 text-center font-bold text-[14px] uppercase tracking-wide">
                Paket Gratis
              </th>
              <th className="py-4 px-6 text-center font-bold text-[14px] uppercase tracking-wide bg-yellow-400/20">
                Paket Mahasiswa
                <div className="inline-flex items-center gap-1 bg-yellow-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-2">
                  <FaStar className="w-2 h-2" />
                  POPULER
                </div>
              </th>
              <th className="py-4 px-6 text-center font-bold text-[14px] uppercase tracking-wide">
                Paket Skilled Worker
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                className="border-b border-neutral-200 hover:bg-neutral-50 transition-colors duration-200"
              >
                <td className="py-4 px-6 text-neutral-800 font-medium text-[13px]">
                  {item.feature}
                </td>
                <td className="py-4 px-6 text-center">
                  {item.gratis ? (
                    <FaCheck className="inline-block text-green-500 w-5 h-5" />
                  ) : (
                    <FaXmark className="inline-block text-red-400 w-5 h-5" />
                  )}
                </td>
                <td className="py-4 px-6 text-center bg-yellow-50/30">
                  {item.mahasiswa ? (
                    <FaCheck className="inline-block text-green-500 w-5 h-5" />
                  ) : (
                    <FaXmark className="inline-block text-red-400 w-5 h-5" />
                  )}
                </td>
                <td className="py-4 px-6 text-center">
                  {item.skilledWorker ? (
                    <FaCheck className="inline-block text-green-500 w-5 h-5" />
                  ) : (
                    <FaXmark className="inline-block text-red-400 w-5 h-5" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Scroll Hint */}
      <p className="text-center text-neutral-400 text-[12px] mt-4 md:hidden">
        ← Geser untuk melihat semua kolom →
      </p>
    </div>
  );
};
