'use client';

import { FC, ReactElement, useState, useEffect } from 'react';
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
} from 'lucide-react';
import {
  getLamaranList,
  ILamaranData,
} from '../../../hooks/lowongan-diluar/storage';

export const RiwayatLamaranModule: FC = (): ReactElement => {
  const router = useRouter();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lamaranList, setLamaranList] = useState<ILamaranData[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const data = getLamaranList();
    setLamaranList(data);
  }, []);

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
      case 'interview':
        return {
          label: 'Interview',
          color: 'bg-purple-100 text-purple-700 border-purple-200',
          icon: FileText,
          iconColor: 'text-purple-600',
        };
      case 'accepted':
        return {
          label: 'Diterima',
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
          label: 'Unknown',
          color: 'bg-neutral-100 text-neutral-700 border-neutral-200',
          icon: Clock,
          iconColor: 'text-neutral-600',
        };
    }
  };

  const filteredData = lamaranList.filter((item) => {
    const matchStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchSearch =
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.perusahaan.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusCounts = {
    all: lamaranList.length,
    pending: lamaranList.filter((item) => item.status === 'pending').length,
    review: lamaranList.filter((item) => item.status === 'review').length,
    interview: lamaranList.filter((item) => item.status === 'interview').length,
    accepted: lamaranList.filter((item) => item.status === 'accepted').length,
    rejected: lamaranList.filter((item) => item.status === 'rejected').length,
  };

  return (
    <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]">
      <div className="max-w-6xl mx-auto">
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div
            onClick={() => setFilterStatus('all')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'all'
                ? 'border-red-base shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-neutral-900">
              {statusCounts.all}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Semua</p>
          </div>
          <div
            onClick={() => setFilterStatus('pending')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'pending'
                ? 'border-yellow-500 shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-yellow-600">
              {statusCounts.pending}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Menunggu</p>
          </div>
          <div
            onClick={() => setFilterStatus('review')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'review'
                ? 'border-blue-500 shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-blue-600">
              {statusCounts.review}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Ditinjau</p>
          </div>
          <div
            onClick={() => setFilterStatus('interview')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'interview'
                ? 'border-purple-500 shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-purple-600">
              {statusCounts.interview}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Interview</p>
          </div>
          <div
            onClick={() => setFilterStatus('accepted')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'accepted'
                ? 'border-green-500 shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-green-600">
              {statusCounts.accepted}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Diterima</p>
          </div>
          <div
            onClick={() => setFilterStatus('rejected')}
            className={`bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
              filterStatus === 'rejected'
                ? 'border-red-500 shadow-lg'
                : 'border-neutral-200'
            }`}
          >
            <p className="text-2xl font-black text-red-600">
              {statusCounts.rejected}
            </p>
            <p className="text-xs font-semibold text-neutral-600">Ditolak</p>
          </div>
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
        {filteredData.length > 0 ? (
          <div className="space-y-4">
            {filteredData.map((lamaran) => {
              const statusConfig = getStatusConfig(lamaran.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div
                  key={lamaran.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Left: Job Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-2xl font-bold text-red-base flex-shrink-0">
                          {lamaran.perusahaan.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-neutral-900 mb-1">
                            {lamaran.judul}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600">
                            <div className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                              <span>{lamaran.perusahaan}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>
                                {lamaran.kota}, {lamaran.negara}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {new Date(
                                  lamaran.tanggalLamar
                                ).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border ${statusConfig.color}`}
                        >
                          <StatusIcon
                            className={`w-4 h-4 ${statusConfig.iconColor}`}
                          />
                          {statusConfig.label}
                        </span>
                      </div>

                      {/* Catatan */}
                      {lamaran.catatan && (
                        <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                          <p className="text-sm text-neutral-700">
                            {lamaran.catatan}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right: Actions */}
                    <div className="flex lg:flex-col gap-2">
                      <button
                        onClick={() =>
                          router.push(
                            `/lowongan-diluar/riwayat/detail/${lamaran.id}`
                          )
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
          // Empty State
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
