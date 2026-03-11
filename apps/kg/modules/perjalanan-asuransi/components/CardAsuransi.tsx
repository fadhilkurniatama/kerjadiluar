'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { Shield, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { IPaketAsuransi } from '../../../hooks/perjalanan-asuransi/constant';

interface CardAsuransiProps {
  data: IPaketAsuransi;
}

export const CardAsuransi: FC<CardAsuransiProps> = ({ data }): ReactElement => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="relative bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 border border-neutral-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden flex flex-col h-full">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#C33149]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />

      {/* Header with Badge */}
      <div className="relative flex items-start justify-between mb-5">
        {/* Provider Icon */}
        <div className="w-12 h-12 bg-gradient-to-br from-[#C33149] to-[#9c2739] rounded-xl flex items-center justify-center shadow-lg">
          <Shield className="w-6 h-6 text-white" />
        </div>

        {/* Badge */}
        <div
          className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
            data.badge === 'Wajib'
              ? 'bg-gradient-to-r from-red-400 to-red-500 text-white'
              : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
          }`}
        >
          {data.badge}
        </div>
      </div>

      {/* Package Name */}
      <div className="relative mb-4 flex-grow">
        <h3 className="text-xl font-bold text-neutral-800 mb-2">
          {data.namaPaket}
        </h3>
        <div className="flex items-center gap-2 text-neutral-600">
          <Building2 className="w-4 h-4" />
          <p className="text-sm font-medium">{data.provider}</p>
        </div>
      </div>

      {/* Coverage Tags */}
      <div className="relative flex flex-wrap gap-2 mb-4">
        {data.coverage.map((item, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Price & Duration */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-4 border border-neutral-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-neutral-600">Premi Bulanan</span>
          <div className="flex items-center gap-1 text-neutral-500">
            <Clock className="w-4 h-4" />
            <span className="text-xs">{data.masaBerlaku}</span>
          </div>
        </div>
        <p className="text-2xl font-black text-[#C33149]">
          {formatCurrency(data.premiBulanan)}
          <span className="text-sm text-neutral-500 font-normal">/bulan</span>
        </p>
      </div>

      {/* Checklist Coverage */}
      <div className="relative space-y-2 mb-6 flex-grow">
        <p className="text-sm font-semibold text-neutral-700 mb-3">
          Yang Tercover:
        </p>
        {data.checklist.map((item, index) => (
          <div key={index} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-neutral-600">{item}</p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-auto relative">
        <Link href={`/perjalanan-asuransi/paket-booking/${data.id}`} className="block w-full">
          <button className="relative w-full py-3.5 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all duration-300 group-hover:scale-[1.02] active:scale-95 overflow-hidden">
            <span className="relative z-10">Pilih Paket</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#9c2739] to-[#7a1d2d] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </Link>
      </div>
    </div>
  );
};
