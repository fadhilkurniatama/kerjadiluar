'use client';

import { FC, ReactElement, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  FileText,
  Calendar,
  Building2,
  MapPin,
  Search,
  Video,
  ExternalLink,
} from 'lucide-react';
import { useLamaranList } from '../../../hooks/lowongan-diluar/hook';
import { useConfirmWawancara } from '../../../hooks/wawancara-persetujuan/hook';
import { useQueryClient } from '@tanstack/react-query';

export const RiwayatLamaranModule: FC = (): ReactElement => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const { data: response, isLoading } = useLamaranList();
  const confirmMutation = useConfirmWawancara();
  const lamaranList = response?.data || [];

  const handleConfirmWawancara = async (wawancaraId: string, statusUser: 'approved' | 'declined') => {
    setConfirmingId(wawancaraId);
    try {
      await confirmMutation.mutateAsync({ id: wawancaraId, statusUser });
      queryClient.invalidateQueries({ queryKey: ['get-lamaran-list'] });
    } catch (error: any) {
      alert(error.response?.data?.message || 'Gagal mengonfirmasi wawancara');
    } finally {
      setConfirmingId(null);
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Menunggu',
          color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
          icon: Clock,
          iconColor: 'text-yellow-600',
        };
      case 'review':
        return {
          label: 'Ditinjau',
          color: 'bg-blue-100 text-blue-700 border-blue-200',
          icon: Eye,
          iconColor: 'text-blue-600',
        };
      case 'approved':
        return {
          label: 'Disetujui',
          color: 'bg-green-100 text-green-700 border-green-200',
          icon: CheckCircle2,
          iconColor: 'text-green-600',
        };
      case 'rejected':
        return {
          label: 'Ditolak',
          color: 'bg-red-100 text-red-700 border-red-200',
          icon: XCircle,
          iconColor: 'text-red-600',
        };
      default:
        return {
          label: 'Menunggu',
          color: 'bg-neutral-100 text-neutral-700 border-neutral-200',
          icon: Clock,
          iconColor: 'text-neutral-600',
        };
    }
  };

  const filteredData = lamaranList.filter((item: any) => {
    const matchStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchSearch =
      item.lowongan?.judul?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lowongan?.perusahaan?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusCounts = {
    all: lamaranList.length,
    pending: lamaranList.filter((item: any) => item.status === 'pending').length,
    review: lamaranList.filter((item: any) => item.status === 'review').length,
    approved: lamaranList.filter((item: any) => item.status === 'approved').length,
    rejected: lamaranList.filter((item: any) => item.status === 'rejected').length,
  };

  return (
    <main className="min-h-screen py-8 pb-16" style={{ background: '#f5f3ee' }}>
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-base transition mb-4"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Kembali
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
            Riwayat Lamaran
          </h1>
          <p className="text-neutral-600">
            Pantau status lamaran pekerjaan Anda di sini
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {[
            { key: 'all', label: 'Semua', color: 'border-red-base', textColor: 'text-neutral-900' },
            { key: 'pending', label: 'Menunggu', color: 'border-yellow-500', textColor: 'text-yellow-600' },
            { key: 'review', label: 'Ditinjau', color: 'border-blue-500', textColor: 'text-blue-600' },
            { key: 'approved', label: 'Disetujui', color: 'border-green-500', textColor: 'text-green-600' },
            { key: 'rejected', label: 'Ditolak', color: 'border-red-500', textColor: 'text-red-600' },
          ].map(({ key, label, color, textColor }) => (
            <div
              key={key}
              onClick={() => setFilterStatus(key)}
              className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
                filterStatus === key ? `${color} shadow-lg` : 'border-neutral-200'
              }`}
            >
              <p className={`text-2xl font-black ${textColor}`}>
                {statusCounts[key as keyof typeof statusCounts]}
              </p>
              <p className="text-xs font-semibold text-neutral-600">{label}</p>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-neutral-200">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan posisi atau perusahaan..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-red-base focus:border-transparent"
            />
          </div>
        </div>

        {/* List Lamaran */}
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                <div className="h-6 bg-neutral-200 rounded w-1/3 mb-3" />
                <div className="h-4 bg-neutral-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredData.length > 0 ? (
          <div className="space-y-4">
            {filteredData.map((lamaran: any) => {
              const statusConfig = getStatusConfig(lamaran.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div
                  key={lamaran.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-2xl font-bold text-red-base flex-shrink-0">
                          {lamaran.lowongan?.perusahaan?.charAt(0) || '?'}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-neutral-900 mb-1">
                            {lamaran.lowongan?.judul || '-'}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600">
                            <div className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                              <span>{lamaran.lowongan?.perusahaan || '-'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>
                                {lamaran.lowongan?.kota}, {lamaran.lowongan?.negara}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {new Date(lamaran.createdAt).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border ${statusConfig.color}`}
                        >
                          <StatusIcon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                          {statusConfig.label}
                        </span>
                      </div>

                      {lamaran.catatanAdmin && (
                        <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                          <p className="text-sm text-neutral-700">{lamaran.catatanAdmin}</p>
                        </div>
                      )}

                      {/* Wawancara Section */}
                      {lamaran.wawancara && (
                        <div className="mt-3">
                          {lamaran.wawancara.statusUser === 'waiting' && (
                            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Video className="w-4 h-4 text-yellow-600" />
                                <p className="text-sm font-bold text-yellow-800">Jadwal Wawancara</p>
                              </div>
                              <div className="flex flex-wrap gap-4 text-sm text-yellow-700 mb-3">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{new Date(lamaran.wawancara.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{lamaran.wawancara.waktu}</span>
                                </div>
                              </div>
                              {lamaran.wawancara.catatanAdmin && (
                                <p className="text-xs text-yellow-700 mb-3">Catatan: {lamaran.wawancara.catatanAdmin}</p>
                              )}
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleConfirmWawancara(lamaran.wawancara.id, 'approved')}
                                  disabled={confirmingId === lamaran.wawancara.id}
                                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition disabled:opacity-50"
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                  {confirmingId === lamaran.wawancara.id ? 'Memproses...' : 'Setuju'}
                                </button>
                                <button
                                  onClick={() => handleConfirmWawancara(lamaran.wawancara.id, 'declined')}
                                  disabled={confirmingId === lamaran.wawancara.id}
                                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 border-2 border-red-300 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition disabled:opacity-50"
                                >
                                  <XCircle className="w-4 h-4" />
                                  Tolak
                                </button>
                              </div>
                            </div>
                          )}

                          {lamaran.wawancara.statusUser === 'approved' && (
                            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                              <div className="flex items-center gap-2 mb-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <p className="text-sm font-bold text-green-800">Wawancara Dikonfirmasi</p>
                              </div>
                              <div className="flex flex-wrap gap-4 text-sm text-green-700 mb-3">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{new Date(lamaran.wawancara.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{lamaran.wawancara.waktu}</span>
                                </div>
                              </div>
                              {lamaran.wawancara.linkZoom && (
                                <a
                                  href={lamaran.wawancara.linkZoom}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition"
                                >
                                  <Video className="w-4 h-4" />
                                  Buka Link Zoom
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          )}

                          {lamaran.wawancara.statusUser === 'declined' && (
                            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                              <div className="flex items-center gap-2">
                                <XCircle className="w-4 h-4 text-red-600" />
                                <p className="text-sm font-bold text-red-800">Wawancara Ditolak</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex lg:flex-col gap-2">
                      <button
                        onClick={() =>
                          router.push(`/lowongan-diluar/riwayat/detail/${lamaran.id}`)
                        }
                        className="flex-1 lg:flex-none px-6 py-3 bg-red-base text-white rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg active:scale-95"
                      >
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-neutral-200">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-12 h-12 text-neutral-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-2">
              Tidak ada lamaran ditemukan
            </h3>
            <p className="text-neutral-600 mb-6">
              {searchQuery
                ? 'Coba kata kunci pencarian yang berbeda'
                : 'Anda belum melamar pekerjaan apapun'}
            </p>
            <button
              onClick={() => router.push('/lowongan-diluar')}
              className="px-8 py-3 bg-red-base text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95"
            >
              Jelajahi Lowongan
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
