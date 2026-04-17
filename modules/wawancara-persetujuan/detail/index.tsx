'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../../components';
import {
  useWawancaraPersetujuanDetail,
} from '../../../hooks/wawancara-persetujuan/hook';
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  Building2,
  MapPin,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface WawancaraDetailModuleProps {
  id: string;
}

export const WawancaraDetailModule: FC<WawancaraDetailModuleProps> = ({
  id,
}): ReactElement => {
  const router = useRouter();
  const { data: response, isLoading } = useWawancaraPersetujuanDetail(id);
  const wawancara = response?.data;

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
    switch (wawancara?.statusUser) {
      case 'waiting':
        return { badge: 'bg-yellow-100 text-yellow-700 border border-yellow-300', text: 'Menunggu Konfirmasi' };
      case 'approved':
        return { badge: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', text: 'Dikonfirmasi' };
      case 'declined':
        return { badge: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', text: 'Ditolak' };
      default:
        return { badge: 'bg-neutral-100 text-neutral-700', text: '-' };
    }
  };

  if (isLoading) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900">
          <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse space-y-6">
            <div className="h-8 bg-neutral-200 rounded w-1/3" />
            <div className="h-64 bg-neutral-200 rounded-2xl" />
          </main>
        </div>
      </BaseLayout>
    );
  }

  if (!wawancara) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              Data Tidak Ditemukan
            </h1>
            <Link href="/wawancara-persetujuan" className="text-pink-600 hover:text-pink-700 font-medium">
              Kembali ke Daftar Wawancara
            </Link>
          </div>
        </div>
      </BaseLayout>
    );
  }

  const styles = getStatusStyles();

  return (
    <BaseLayout>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link
              href="/wawancara-persetujuan"
              className="text-neutral-600 dark:text-neutral-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              Jadwal Wawancara
            </Link>
            <ChevronRight className="w-4 h-4 text-neutral-400" />
            <span className="text-neutral-900 dark:text-neutral-50 font-medium">
              Detail Wawancara
            </span>
          </nav>

          {/* Header Card */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-2xl font-bold text-pink-600">
                  {wawancara.lamaran?.lowongan?.perusahaan?.charAt(0) || '?'}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
                    {wawancara.lamaran?.lowongan?.perusahaan || '-'}
                  </h1>
                  <p className="text-xl text-neutral-600 dark:text-neutral-400">
                    {wawancara.lamaran?.lowongan?.judul || '-'}
                  </p>
                </div>
              </div>
              <span className={`px-6 py-3 rounded-full text-sm font-bold uppercase ${styles.badge}`}>
                {styles.text}
              </span>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Tanggal</p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {formatTanggal(wawancara.tanggal)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Waktu</p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">{wawancara.waktu}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Platform</p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">Online (Zoom)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Lokasi</p>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {wawancara.lamaran?.lowongan?.kota}, {wawancara.lamaran?.lowongan?.negara}
                  </p>
                </div>
              </div>
            </div>

            {/* Zoom Link (only if approved) */}
            {wawancara.statusUser === 'approved' && wawancara.linkZoom && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                <p className="text-sm font-bold text-green-800 mb-1">Link Zoom Wawancara</p>
                <a
                  href={wawancara.linkZoom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-semibold hover:underline break-all"
                >
                  {wawancara.linkZoom}
                </a>
              </div>
            )}

            {/* Catatan Admin */}
            {wawancara.catatanAdmin && (
              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 mb-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-50 mb-3">
                  Catatan Admin
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {wawancara.catatanAdmin}
                </p>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-all font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                Kembali
              </button>

              {wawancara.statusUser === 'waiting' && (
                <Link
                  href={`/wawancara-persetujuan/${id}/konfirmasi`}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg hover:from-pink-700 hover:to-red-700 transition-all font-bold shadow-lg"
                >
                  Konfirmasi Kehadiran
                  <ChevronRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </main>
      </div>
    </BaseLayout>
  );
};
