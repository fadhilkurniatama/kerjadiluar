'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { FaCheckCircle, FaUsers, FaHome, FaFlag } from 'react-icons/fa';
import { TPendampinganTempatTinggalItem } from '../../../hooks/pendampingan-tempat-tinggal/type.d';

export const AkomodasiCard: FC<TPendampinganTempatTinggalItem> = (props): ReactElement => {
  const {
    id,
    nama,
    tipe,
    negara,
    kota,
    biaya_per_bulan,
    mata_uang,
    is_free,
    fasilitas,
    kapasitas,
    unit_tersedia,
    deskripsi,
  } = props;

  const typeColors: Record<string, string> = {
    Asrama: 'bg-blue-100 text-blue-700 border-blue-300',
    Apartemen: 'bg-purple-100 text-purple-700 border-purple-300',
    'Share House': 'bg-green-100 text-green-700 border-green-300',
  };

  const getAvailabilityBadge = () => {
    if (unit_tersedia === 0) return { text: 'Habis', color: 'bg-red-500 text-white' };
    if (unit_tersedia <= 10) return { text: `${unit_tersedia} unit`, color: 'bg-orange-500 text-white' };
    return { text: `${unit_tersedia} unit`, color: 'bg-green-500 text-white' };
  };

  const availabilityBadge = getAvailabilityBadge();
  const displayFasilitas = (fasilitas ?? []).slice(0, 4);
  const remainingCount = (fasilitas ?? []).length - 4;
  const harga = is_free ? 'Gratis' : `${mata_uang} ${biaya_per_bulan?.toLocaleString('id-ID')}`;

  return (
    <Link
      href={`/pendampingan-tempat-tinggal/${id}`}
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200 hover:border-red-base transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 block"
    >
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 border-b-2 border-neutral-200">
        <div className="mb-3">
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full border ${typeColors[tipe] ?? 'bg-neutral-100 text-neutral-700 border-neutral-300'}`}>
            <FaHome className="w-3 h-3" />
            {tipe}
          </span>
        </div>

        <h3 className="text-neutral-900 text-xl font-extrabold mb-2">{nama}</h3>

        <div className="flex items-center gap-2 text-neutral-600 text-[13px] mb-4">
          <FaFlag className="text-red-base" />
          <span>{kota}, {negara}</span>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-neutral-200">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-extrabold text-red-base">{harga}</span>
            {!is_free && <span className="text-[12px] text-neutral-500">/bulan</span>}
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-neutral-600 text-[13px] leading-relaxed mb-4 line-clamp-2">{deskripsi}</p>

        <div className="mb-6">
          <h4 className="text-neutral-700 font-bold text-[12px] uppercase tracking-wide mb-3">Fasilitas</h4>
          <div className="flex flex-wrap gap-2">
            {displayFasilitas.map((facility, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-700 text-[11px] font-medium px-3 py-1 rounded-full border border-neutral-200">
                <FaCheckCircle className="text-green-500 w-3 h-3" />
                {facility}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="inline-flex items-center bg-red-base text-white text-[11px] font-bold px-3 py-1 rounded-full">
                +{remainingCount} lainnya
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div className="flex items-center gap-2">
            <FaUsers className="text-neutral-500 w-4 h-4" />
            <span className="text-neutral-700 text-[12px] font-medium">{kapasitas} orang</span>
          </div>
          <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${availabilityBadge.color}`}>
            {availabilityBadge.text}
          </span>
        </div>
      </div>
    </Link>
  );
};
