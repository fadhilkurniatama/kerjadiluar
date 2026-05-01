'use client';

import { FC, ReactElement } from 'react';
import { Plane, MapPin, DollarSign } from 'lucide-react';
import Link from 'next/link';

interface CardPerjalananProps {
  data: any;
}

export const CardPerjalanan: FC<CardPerjalananProps> = ({ data }): ReactElement => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
    }).format(date);
  };

  return (
    <div className="relative bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 border border-neutral-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#C33149]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />

      <div className="relative flex items-start justify-between mb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-[#C33149] to-[#9c2739] rounded-xl flex items-center justify-center shadow-lg">
          <Plane className="w-6 h-6 text-white" />
        </div>
        <div className="px-3 py-1.5 rounded-full text-xs font-bold shadow-sm bg-gradient-to-r from-green-400 to-green-500 text-white">
          {data.status ?? 'planned'}
        </div>
      </div>

      <div className="relative mb-4">
        <h3 className="text-lg font-bold text-neutral-800">{data.airline ?? '-'}</h3>
      </div>

      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-4 border border-neutral-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C33149]" />
            <span className="text-base font-bold text-neutral-800">{data.route}</span>
          </div>
          <Plane className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      <div className="relative space-y-3 mb-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-neutral-500" />
          <span className="text-xl font-black text-[#C33149]">
            {formatCurrency(data.estimated_cost ?? 0)}
          </span>
        </div>
        {data.departure_date && (
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <div>
              <span className="text-xs text-neutral-500">Berangkat: </span>
              <span className="text-sm font-bold text-neutral-800">{formatDate(data.departure_date)}</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto relative">
        <Link href={`/perjalanan-asuransi/detail/${data.id}`} className="block w-full">
          <button className="relative w-full py-3.5 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all duration-300 group-hover:scale-[1.02] active:scale-95 overflow-hidden">
            <span className="relative z-10">Lihat Detail</span>
          </button>
        </Link>
      </div>
    </div>
  );
};
