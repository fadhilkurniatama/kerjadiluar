'use client';

import { FC, ReactElement } from 'react';
import {
  Video,
  Building2,
  Calendar as CalendarIcon,
  Clock,
} from 'lucide-react';
import { TWawancara } from '../../../hooks/wawancara-persetujuan/constant';
import Link from 'next/link';

export const WawancaraCard: FC<TWawancara> = ({
  id,
  namaPerusahaan,
  logo,
  posisi,
  tanggalWawancara,
  waktu,
  tipe,
  lokasi,
  status,
  catatan,
}): ReactElement => {
  const formatTanggal = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('id-ID', options);
  };

  const getStatusStyles = () => {
    switch (status) {
      case 'scheduled':
        return {
          border: 'border-l-yellow-500',
          badge:
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
          text: 'Dijadwalkan',
        };
      case 'completed':
        return {
          border: 'border-l-green-500',
          badge:
            'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
          text: 'Selesai',
        };
      case 'cancelled':
        return {
          border: 'border-l-red-500',
          badge: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
          text: 'Dibatalkan',
        };
      default:
        return {
          border: 'border-l-neutral-500',
          badge: 'bg-neutral-100 text-neutral-700',
          text: status,
        };
    }
  };

  const styles = getStatusStyles();

  return (
    <Link href={`/wawancara-persetujuan/${id}`}>
      <div
        className={`bg-white dark:bg-neutral-800 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border-l-4 ${styles.border} hover:border-l-8 border border-neutral-200 dark:border-neutral-700 overflow-hidden group cursor-pointer`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${styles.badge}`}
            >
              {styles.text}
            </span>
            <span className="text-3xl">{logo}</span>
          </div>

          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-1">
            {namaPerusahaan}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
            {posisi}
          </p>

          <div className="flex items-center gap-2 mb-3 text-sm text-neutral-700 dark:text-neutral-300">
            <CalendarIcon className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">
              {formatTanggal(tanggalWawancara)}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-4 text-sm text-neutral-700 dark:text-neutral-300">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{waktu}</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            {tipe === 'online' ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                <Video className="w-3 h-3" />
                Online
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                <Building2 className="w-3 h-3" />
                Offline
              </span>
            )}
            <span className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
              {lokasi}
            </span>
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-400 italic line-clamp-2 leading-relaxed">
            {catatan}
          </p>
        </div>
      </div>
    </Link>
  );
};

export const WawancaraCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md border-l-4 border-l-neutral-300 border border-neutral-200 dark:border-neutral-700 overflow-hidden animate-pulse">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-24"></div>
          <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full"></div>
        </div>
        <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded mb-2 w-3/4"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-1/2"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-3 w-full"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-2/3"></div>
        <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-32"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-5/6 mt-2"></div>
      </div>
    </div>
  );
};
