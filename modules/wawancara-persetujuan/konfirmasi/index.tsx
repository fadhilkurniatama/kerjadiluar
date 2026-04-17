'use client';

import { FC, ReactElement, useState } from 'react';
import { BaseLayout } from '../../../components';
import {
  useWawancaraPersetujuanDetail,
  useConfirmWawancara,
} from '../../../hooks/wawancara-persetujuan/hook';
import {
  Calendar as CalendarIcon,
  Clock,
  ArrowLeft,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface WawancaraKonfirmasiModuleProps {
  id: string;
}

export const WawancaraKonfirmasiModule: FC<WawancaraKonfirmasiModuleProps> = ({
  id,
}): ReactElement => {
  const router = useRouter();
  const { data: response, isLoading } = useWawancaraPersetujuanDetail(id);
  const wawancara = response?.data;
  const confirmMutation = useConfirmWawancara();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedStatus, setConfirmedStatus] = useState<'approved' | 'declined' | null>(null);
  const [zoomLink, setZoomLink] = useState<string | null>(null);

  const formatTanggal = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleConfirm = async (statusUser: 'approved' | 'declined') => {
    setIsSubmitting(true);
    try {
      const result = await confirmMutation.mutateAsync({ id, statusUser });
      setConfirmedStatus(statusUser);
      if (statusUser === 'approved' && result.data.linkZoom) {
        setZoomLink(result.data.linkZoom);
      }
      setIsSuccess(true);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Gagal mengonfirmasi wawancara');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900">
          <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse space-y-6">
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

  if (isSuccess) {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
              confirmedStatus === 'approved' ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {confirmedStatus === 'approved' ? (
                <CheckCircle className="w-12 h-12 text-green-600" />
              ) : (
                <XCircle className="w-12 h-12 text-red-600" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              {confirmedStatus === 'approved' ? 'Wawancara Dikonfirmasi!' : 'Wawancara Ditolak'}
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              {confirmedStatus === 'approved'
                ? 'Anda telah mengkonfirmasi kehadiran wawancara. Persiapkan diri Anda dengan baik!'
                : 'Anda telah menolak jadwal wawancara ini.'}
            </p>

            {confirmedStatus === 'approved' && zoomLink && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm font-bold text-green-800 mb-2">Link Zoom Wawancara</p>
                <a
                  href={zoomLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-semibold hover:underline break-all text-sm"
                >
                  {zoomLink}
                </a>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                onClick={() => router.push(`/wawancara-persetujuan/${id}`)}
                className="w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg font-bold hover:from-pink-700 hover:to-red-700 transition-all"
              >
                Lihat Detail Wawancara
              </button>
              <Link
                href="/wawancara-persetujuan"
                className="w-full px-6 py-3 bg-neutral-200 text-neutral-700 rounded-lg font-medium hover:bg-neutral-300 transition-all text-center"
              >
                Kembali ke Daftar
              </Link>
            </div>
          </div>
        </div>
      </BaseLayout>
    );
  }

  if (wawancara.statusUser !== 'waiting') {
    return (
      <BaseLayout>
        <div className="min-h-screen bg-white dark:bg-neutral-900 flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              Wawancara sudah dikonfirmasi sebelumnya
            </h1>
            <Link href={`/wawancara-persetujuan/${id}`} className="text-pink-600 hover:text-pink-700 font-medium">
              Lihat Detail Wawancara
            </Link>
          </div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-pink-600 transition mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>

          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-8">
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
              Konfirmasi Wawancara
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              Harap konfirmasi kehadiran Anda untuk jadwal wawancara berikut.
            </p>

            {/* Wawancara Summary */}
            <div className="bg-pink-50 dark:bg-neutral-700 rounded-xl p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center text-xl font-bold text-pink-600">
                  {wawancara.lamaran?.lowongan?.perusahaan?.charAt(0) || '?'}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">
                    {wawancara.lamaran?.lowongan?.perusahaan || '-'}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {wawancara.lamaran?.lowongan?.judul || '-'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CalendarIcon className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-neutral-500">Tanggal</p>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
                      {formatTanggal(wawancara.tanggal)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-neutral-500">Waktu</p>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
                      {wawancara.waktu}
                    </p>
                  </div>
                </div>
              </div>

              {wawancara.catatanAdmin && (
                <div className="mt-4 pt-4 border-t border-pink-200 dark:border-neutral-600">
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    <span className="font-semibold">Catatan Admin:</span> {wawancara.catatanAdmin}
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleConfirm('declined')}
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-red-300 text-red-600 rounded-xl font-bold hover:bg-red-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <XCircle className="w-5 h-5" />
                {isSubmitting ? 'Memproses...' : 'Tolak Wawancara'}
              </button>
              <button
                onClick={() => handleConfirm('approved')}
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-xl font-bold hover:from-pink-700 hover:to-red-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle className="w-5 h-5" />
                {isSubmitting ? 'Memproses...' : 'Setuju & Konfirmasi'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </BaseLayout>
  );
};
