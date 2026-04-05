'use client';

import { FC, ReactElement } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
} from 'lucide-react';
import { TWawancaraPersetujuanItem } from '../../../hooks/wawancara-persetujuan/type';
import Link from 'next/link';

interface WawancaraCardProps {
  data: TWawancaraPersetujuanItem;
}

export const WawancaraCard: FC<WawancaraCardProps> = ({ data }): ReactElement => {
  const { id, tanggal, waktu, statusUser, lamaran } = data;

  const formatTanggal = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusStyles = () => {
    switch (statusUser) {
      case 'waiting':
        return { badge: 'bg-yellow-100 text-yellow-700 border border-yellow-300', text: 'Menunggu Konfirmasi' };
      case 'approved':
        return { badge: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', text: 'Dikonfirmasi' };
      case 'declined':
        return { badge: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', text: 'Ditolak' };
      default:
        return { badge: 'bg-neutral-100 text-neutral-700', text: statusUser };
    }
  };

  const styles = getStatusStyles();

  return (
    <Link href={`/wawancara-persetujuan/${id}`}>
      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-200 dark:border-neutral-700 overflow-hidden group cursor-pointer">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${styles.badge}`}>
              {styles.text}
            </span>
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-lg font-bold text-pink-600">
              {lamaran?.lowongan?.perusahaan?.charAt(0) || '?'}
            </div>
          </div>

          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-1">
            {lamaran?.lowongan?.perusahaan || '-'}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
            {lamaran?.lowongan?.judul || '-'}
          </p>

          <div className="flex items-center gap-2 mb-3 text-sm text-neutral-700 dark:text-neutral-300">
            <CalendarIcon className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">{formatTanggal(tanggal)}</span>
          </div>
          <div className="flex items-center gap-2 mb-4 text-sm text-neutral-700 dark:text-neutral-300">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{waktu}</span>
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {lamaran?.lowongan?.kota}, {lamaran?.lowongan?.negara}
          </p>
        </div>
      </div>
    </Link>
  );
};

export const WawancaraCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md border border-neutral-200 dark:border-neutral-700 overflow-hidden animate-pulse">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-24"></div>
          <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full"></div>
        </div>
        <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded mb-2 w-3/4"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-1/2"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-3 w-full"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-2/3"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
      </div>
    </div>
  );
};
