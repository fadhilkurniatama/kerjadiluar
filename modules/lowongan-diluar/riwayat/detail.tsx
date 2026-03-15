'use client';

import { FC, ReactElement, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Mail,
  Phone,
  FileText,
  Link as LinkIcon,
  User,
  Building2,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
} from 'lucide-react';
import {
  getLamaranById,
  ILamaranData,
} from '../../../hooks/lowongan-diluar/storage';

export const DetailLamaranModule: FC = (): ReactElement => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [lamaran, setLamaran] = useState<ILamaranData | null>(null);

  useEffect(() => {
    // Load data from localStorage
    const data = getLamaranById(id);
    if (data) {
      setLamaran(data);
    }
  }, [id]);

  if (!lamaran) {
    return (
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-neutral-800 mb-4">
            Detail lamaran tidak ditemukan
          </h1>
          <button
            onClick={() => router.push('/lowongan-diluar/riwayat')}
            className="px-6 py-3 bg-red-base text-white rounded-xl font-semibold hover:bg-red-700 transition"
          >
            Kembali ke Riwayat
          </button>
        </div>
      </main>
    );
  }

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

  const statusConfig = getStatusConfig(lamaran.status);
  const StatusIcon = statusConfig.icon;

  return (
    <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.push('/lowongan-diluar/riwayat')}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-base transition mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Riwayat
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center text-3xl font-bold text-red-base flex-shrink-0">
              {lamaran.perusahaan.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {lamaran.judul}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-neutral-600 mb-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  <span className="font-semibold">{lamaran.perusahaan}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>
                    {lamaran.kota}, {lamaran.negara}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  <span>{lamaran.tipeKontrak}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border ${statusConfig.color}`}
                >
                  <StatusIcon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                  {statusConfig.label}
                </span>
                <div className="flex items-center gap-2 text-sm text-neutral-600">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Dilamar pada{' '}
                    {new Date(lamaran.tanggalLamar).toLocaleDateString(
                      'id-ID',
                      {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      }
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Status Note */}
          {lamaran.catatan && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <StatusIcon className={`w-5 h-5 ${statusConfig.iconColor}`} />
                Status Terkini
              </h3>
              <p className="text-neutral-700">{lamaran.catatan}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Personal Info & Documents */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-red-base" />
                Informasi Pribadi
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-600 font-medium">
                      Nama Lengkap
                    </p>
                    <p className="text-lg font-bold text-neutral-900">
                      {lamaran.namaLengkap}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-600 font-medium">
                      Email
                    </p>
                    <p className="text-lg font-bold text-neutral-900">
                      {lamaran.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-600 font-medium">
                      Nomor Telepon
                    </p>
                    <p className="text-lg font-bold text-neutral-900">
                      {lamaran.nomorTelepon}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                <FileText className="w-6 h-6 text-red-base" />
                Dokumen Lamaran
              </h2>
              <div className="space-y-4">
                {/* CV/Resume */}
                <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600 font-medium">
                        CV / Resume
                      </p>
                      <p className="text-base font-bold text-neutral-900">
                        {lamaran.cvFileName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Portfolio Link */}
                {lamaran.portfolioLink && (
                  <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                          <LinkIcon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600 font-medium">
                            Portfolio / LinkedIn
                          </p>
                          <a
                            href={lamaran.portfolioLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-bold text-blue-600 hover:underline"
                          >
                            {lamaran.portfolioLink}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cover Letter File */}
                {lamaran.suratLamaranFileName && (
                  <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <FileText className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600 font-medium">
                          Surat Lamaran
                        </p>
                        <p className="text-base font-bold text-neutral-900">
                          {lamaran.suratLamaranFileName}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cover Letter Link */}
                {lamaran.suratLamaranLink && (
                  <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                          <LinkIcon className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600 font-medium">
                            Link Surat Lamaran
                          </p>
                          <a
                            href={lamaran.suratLamaranLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-bold text-purple-600 hover:underline break-all"
                          >
                            {lamaran.suratLamaranLink}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Actions */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-6 shadow-lg sticky top-6">
              <h3 className="text-lg font-bold text-neutral-900 mb-4">
                Aksi Cepat
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() =>
                    router.push(`/lowongan-diluar/detail/${lamaran.lowonganId}`)
                  }
                  className="w-full px-6 py-3 bg-red-base text-white rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg active:scale-95"
                >
                  Lihat Detail Lowongan
                </button>
                <button
                  onClick={() => router.push('/lowongan-diluar/riwayat')}
                  className="w-full px-6 py-3 bg-white border-2 border-neutral-300 text-neutral-700 rounded-xl font-semibold hover:bg-neutral-50 transition-all active:scale-95"
                >
                  Kembali ke Riwayat
                </button>
                <button
                  onClick={() => router.push('/lowongan-diluar')}
                  className="w-full px-6 py-3 bg-white border-2 border-neutral-300 text-neutral-700 rounded-xl font-semibold hover:bg-neutral-50 transition-all active:scale-95"
                >
                  Cari Lowongan Lain
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6 border border-blue-100">
              <h3 className="text-lg font-bold text-neutral-900 mb-3">
                💡 Tips
              </h3>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>
                    Pastikan email Anda aktif untuk menerima notifikasi
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Cek folder spam secara berkala</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Persiapkan diri untuk interview</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
