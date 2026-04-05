'use client';

import { FC, ReactElement } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  Building2,
} from 'lucide-react';
import { formatGaji } from '../../../hooks/lowongan-diluar/constant';
import { useLowonganDiluarDetail } from '../../../hooks/lowongan-diluar/hook';

export const LowonganDiluarDetailModule: FC = (): ReactElement => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { data: response, isLoading } = useLowonganDiluarDetail(id);
  const lowongan = response?.data;

  if (isLoading) {
    return (
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
        <div className="max-w-5xl mx-auto animate-pulse space-y-6">
          <div className="h-8 bg-neutral-200 rounded w-1/3" />
          <div className="h-48 bg-neutral-200 rounded-3xl" />
          <div className="h-32 bg-neutral-200 rounded-3xl" />
        </div>
      </main>
    );
  }

  if (!lowongan) {
    return (
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-neutral-800 mb-4">
            Lowongan tidak ditemukan
          </h1>
          <button
            onClick={() => router.push('/lowongan-diluar')}
            className="px-6 py-3 bg-red-base text-white rounded-xl font-semibold hover:bg-red-700 transition"
          >
            Kembali ke Daftar Lowongan
          </button>
        </div>
      </main>
    );
  }

  const isOpen = lowongan.status === 'open';
  const formattedGaji = formatGaji(lowongan.gajiMin, lowongan.gajiMax, lowongan.mataUang);

  const handleLamar = () => {
    router.push(`/lowongan-diluar/apply/${lowongan.id}`);
  };

  const handleKembali = () => {
    router.push('/lowongan-diluar');
  };

  return (
    <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6">
          <button
            onClick={handleKembali}
            className="text-neutral-600 hover:text-red-base transition font-medium"
          >
            Lowongan Diluar
          </button>
          <span className="text-neutral-400">/</span>
          <span className="text-neutral-800 font-semibold line-clamp-1">
            {lowongan.judul}
          </span>
        </nav>

        {/* Detail Header */}
        <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-3">
                {lowongan.judul}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-neutral-600" />
                <span className="text-lg text-neutral-700 font-medium">
                  {lowongan.perusahaan}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                    isOpen
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {isOpen ? 'Dibuka' : 'Ditutup'}
                </span>
                <div className="flex items-center gap-2 text-neutral-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    Deadline:{' '}
                    {new Date(lowongan.deadline).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-neutral-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-neutral-600 font-medium">Lokasi</p>
                <p className="text-lg font-bold text-neutral-900">
                  {lowongan.kota}, {lowongan.negara}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-neutral-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-neutral-600 font-medium">Gaji</p>
                <p className="text-lg font-bold text-neutral-900">
                  {formattedGaji}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-neutral-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-neutral-600 font-medium">
                  Tipe Kontrak
                </p>
                <p className="text-lg font-bold text-neutral-900">
                  {lowongan.tipeKontrak}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Deskripsi Pekerjaan */}
        <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">
            Deskripsi Pekerjaan
          </h2>
          <p className="text-neutral-700 leading-relaxed mb-6">
            {lowongan.deskripsiLengkap || lowongan.deskripsi}
          </p>

          {lowongan.tanggungjawab && lowongan.tanggungjawab.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                Tanggung Jawab
              </h3>
              <ul className="space-y-2">
                {lowongan.tanggungjawab.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {lowongan.kualifikasi && lowongan.kualifikasi.length > 0 && (
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Persyaratan
            </h2>
            <ul className="space-y-3">
              {lowongan.kualifikasi.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {lowongan.benefit && lowongan.benefit.length > 0 && (
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Benefit & Fasilitas
            </h2>
            <ul className="space-y-3">
              {lowongan.benefit.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sticky bottom-6 bg-white p-6 rounded-2xl shadow-xl border border-neutral-200">
          <button
            onClick={handleKembali}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-neutral-100 text-neutral-800 rounded-xl font-semibold hover:bg-neutral-200 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>
          <button
            onClick={handleLamar}
            disabled={!isOpen}
            className={`flex-1 px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 ${
              isOpen
                ? 'bg-red-base text-white hover:bg-red-700 shadow-lg'
                : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
            }`}
          >
            {isOpen ? 'Lamar Sekarang' : 'Lowongan Ditutup'}
          </button>
        </div>
      </div>
    </main>
  );
};
