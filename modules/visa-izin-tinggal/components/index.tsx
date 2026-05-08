'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { Clock, DollarSign, FileText } from 'lucide-react';
import { TVisaIzinTinggalItem } from '../../../hooks/visa-izin-tinggal/type.d';

export const VisaCard: FC<TVisaIzinTinggalItem> = (props): ReactElement => {
  const {
    id,
    nama,
    negara,
    deskripsi,
    estimasi_proses,
    biaya,
    status,
    persyaratan,
  } = props;

  const statusConfig = {
    available: { text: 'Tersedia', color: 'bg-green-100 text-green-700 border-green-300' },
    unavailable: { text: 'Tidak Tersedia', color: 'bg-red-100 text-red-700 border-red-300' },
  };

  const statusBadge = statusConfig[status] ?? statusConfig.unavailable;
  const previewDocs = (persyaratan ?? []).slice(0, 3);
  const remainingDocs = (persyaratan ?? []).length - 3;

  return (
    <Link
      href={`/visa-izin-tinggal/${id}`}
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200 hover:border-red-base transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 block"
    >
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 border-b-2 border-neutral-200">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-2 bg-white text-neutral-700 text-[12px] font-bold px-3 py-1.5 rounded-full border-2 border-neutral-200">
            {negara}
          </span>
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${statusBadge.color}`}>
            {statusBadge.text}
          </span>
        </div>

        <h3 className="text-neutral-900 text-xl font-extrabold mb-3">{nama}</h3>
        <p className="text-neutral-600 text-[13px] leading-relaxed line-clamp-3">{deskripsi}</p>
      </div>

      <div className="p-6">
        <div className="border-t border-neutral-200 mb-4" />

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-red-base mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] text-neutral-500 uppercase font-semibold">Waktu Proses</p>
              <p className="text-[13px] text-neutral-900 font-bold">{estimasi_proses}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <DollarSign className="w-4 h-4 text-red-base mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] text-neutral-500 uppercase font-semibold">Biaya</p>
              <p className="text-[13px] text-neutral-900 font-bold">{biaya}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-neutral-500" />
            <p className="text-[11px] text-neutral-500 uppercase font-semibold">Dokumen Diperlukan</p>
          </div>
          <ul className="space-y-1.5 mb-2">
            {previewDocs.map((doc: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-[12px] text-neutral-700">
                <span className="mt-1 w-1 h-1 rounded-full bg-red-base shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
          {remainingDocs > 0 && (
            <p className="text-[11px] text-red-base font-semibold">+{remainingDocs} dokumen lainnya</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export const VisaCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200 animate-pulse">
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 border-b-2 border-neutral-200">
        <div className="flex items-center justify-between mb-4">
          <div className="h-7 bg-neutral-200 rounded-full w-28" />
          <div className="h-6 bg-neutral-200 rounded-full w-24" />
        </div>
        <div className="h-6 bg-neutral-300 rounded w-3/4 mb-3" />
        <div className="space-y-2">
          <div className="h-4 bg-neutral-200 rounded w-full" />
          <div className="h-4 bg-neutral-200 rounded w-5/6" />
        </div>
      </div>
      <div className="p-6">
        <div className="border-t border-neutral-200 mb-4" />
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="h-12 bg-neutral-200 rounded" />
          <div className="h-12 bg-neutral-200 rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-neutral-200 rounded w-full" />
          <div className="h-4 bg-neutral-200 rounded w-4/5" />
          <div className="h-4 bg-neutral-200 rounded w-3/4" />
        </div>
      </div>
    </div>
  );
};
