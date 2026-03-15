'use client';

import { FC, ReactElement } from 'react';
import { Plane, MapPin, DollarSign } from 'lucide-react';
import { IPerjalananAsuransi } from '../../../hooks/perjalanan-asuransi/constant';
import Link from 'next/link';

interface CardPerjalananProps {
  data: IPerjalananAsuransi;
}

export const CardPerjalanan: FC<CardPerjalananProps> = ({
  data,
}): ReactElement => {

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
      month: 'short',
    }).format(date);
  };

  return (
    <div
      className="relative bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 border border-neutral-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden flex flex-col h-full"
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#C33149]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-base/5 rounded-full blur-2xl" />

      {/* Header with Badge */}
      <div className="relative flex items-start justify-between mb-5">
        {/* Maskapai Logo Placeholder */}
        <div className="w-12 h-12 bg-gradient-to-br from-[#C33149] to-[#9c2739] rounded-xl flex items-center justify-center shadow-lg">
          <Plane className="w-6 h-6 text-white" />
        </div>

        {/* Badge */}
        <div
          className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
            data.badgeType === 'Termasuk Paket'
              ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
              : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
          }`}
        >
          {data.badgeType}
        </div>
      </div>

      {/* Maskapai Name */}
      <div className="relative mb-4">
        <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">
          {data.kelas}
        </p>
        <h3 className="text-lg font-bold text-neutral-800">{data.maskapai}</h3>
      </div>

      {/* Route */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-4 border border-neutral-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C33149]" />
            <span className="text-base font-bold text-neutral-800">
              {data.rute.dari}
            </span>
          </div>

          <div className="flex flex-col items-center px-2">
            <Plane className="w-4 h-4 text-neutral-400 mb-1 group-hover:translate-x-1 transition-transform" />
            <div className="w-12 h-0.5 bg-gradient-to-r from-[#C33149] to-gold-base rounded-full" />
            <p className="text-[10px] text-neutral-500 mt-1">
              {data.durasiPenerbangan}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-neutral-800">
              {data.rute.ke}
            </span>
            <MapPin className="w-4 h-4 text-gold-base" />
          </div>
        </div>
      </div>

      {/* Price & Date */}
      <div className="relative space-y-3 mb-4">
        {/* Price */}
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-neutral-500" />
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-[#C33149]">
              {formatCurrency(data.estimasiBiaya.min)}
            </span>
            <span className="text-xs text-neutral-500">-</span>
            <span className="text-sm font-semibold text-neutral-600">
              {formatCurrency(data.estimasiBiaya.max)}
            </span>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-neutral-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <div>
            <span className="text-xs text-neutral-500">Berangkat: </span>
            <span className="text-sm font-bold text-neutral-800">
              {formatDate(data.tanggalKeberangkatan)}
            </span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-auto relative">
        <Link href={`/perjalanan-asuransi/detail/${data.id}`} className="block w-full">
          <button className="relative w-full py-3.5 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all duration-300 group-hover:scale-[1.02] active:scale-95 overflow-hidden">
            <span className="relative z-10">Apply Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#9c2739] to-[#7a1d2d] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </Link>
      </div>
    </div>
  );
};
