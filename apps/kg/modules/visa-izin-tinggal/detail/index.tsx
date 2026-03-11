'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Clock,
  DollarSign,
  FileText,
  ArrowLeft,
} from 'lucide-react';
import { TVisaItem } from '../../../hooks/visa-izin-tinggal/constant';

type VisaDetailProps = {
  visa: TVisaItem;
};

export const VisaDetailModule: FC<VisaDetailProps> = ({
  visa,
}): ReactElement => {
  const statusConfig = {
    available: {
      text: 'Tersedia',
      color: 'bg-green-100 text-green-700 border-green-300',
    },
    unavailable: {
      text: 'Tidak Tersedia',
      color: 'bg-red-100 text-red-700 border-red-300',
    },
  };

  const statusBadge = statusConfig[visa.status];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Breadcrumb */}
      <section className="w-full bg-white py-4 px-6 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2 text-[13px]">
            <Link
              href="/visa-izin-tinggal"
              className="text-neutral-600 hover:text-red-base transition-colors"
            >
              Visa & Izin Tinggal
            </Link>
            <ChevronRight className="w-4 h-4 text-neutral-400" />
            <span className="text-neutral-900 font-semibold">{visa.type}</span>
          </div>
        </div>
      </section>

      {/* Header Section */}
      <section className="w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base py-12 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-white text-3xl md:text-4xl font-extrabold mb-3">
                {visa.type}
              </h1>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-[13px] font-bold px-4 py-2 rounded-full border border-white/20">
                  <span className="text-xl">{visa.countryFlag}</span>
                  {visa.country}
                </span>
                <span
                  className={`text-[11px] font-bold px-4 py-2 rounded-full border ${statusBadge.color}`}
                >
                  {statusBadge.text}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Grid Section */}
      <section className="w-full py-8 px-6 bg-white border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Processing Time Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-500 text-white p-2 rounded-lg">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-neutral-700 text-[12px] font-bold uppercase tracking-wide">
                  Waktu Proses
                </h3>
              </div>
              <p className="text-neutral-900 text-2xl font-extrabold">
                {visa.processingTime}
              </p>
            </div>

            {/* Cost Card */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-500 text-white p-2 rounded-lg">
                  <DollarSign className="w-5 h-5" />
                </div>
                <h3 className="text-neutral-700 text-[12px] font-bold uppercase tracking-wide">
                  Biaya
                </h3>
              </div>
              <p className="text-neutral-900 text-2xl font-extrabold">
                {visa.cost}
              </p>
            </div>

            {/* Status Card */}
            <div
              className={`rounded-xl p-6 border-2 ${
                visa.status === 'available'
                  ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
                  : 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`p-2 rounded-lg text-white ${
                    visa.status === 'available' ? 'bg-green-500' : 'bg-red-500'
                  }`}
                >
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-neutral-700 text-[12px] font-bold uppercase tracking-wide">
                  Status
                </h3>
              </div>
              <p className="text-neutral-900 text-2xl font-extrabold">
                {statusBadge.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="w-full py-12 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-neutral-200">
            <h2 className="text-neutral-900 text-2xl font-extrabold mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-red-base" />
              Tentang Visa Ini
            </h2>
            <p className="text-neutral-700 text-[15px] leading-relaxed mb-4">
              {visa.detailedDescription}
            </p>
            <p className="text-neutral-600 text-[14px] leading-relaxed">
              {visa.description}
            </p>
          </div>
        </div>
      </section>

      {/* Documents Required Section */}
      <section className="w-full py-12 px-6 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-neutral-200">
            <h2 className="text-neutral-900 text-2xl font-extrabold mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-red-base" />
              Dokumen yang Diperlukan
            </h2>
            <ol className="space-y-4">
              {visa.documents_required.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-base text-white text-[14px] font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-neutral-900 text-[15px] font-semibold">
                      {doc}
                    </p>
                  </div>
                  <FileText className="w-5 h-5 text-neutral-400 shrink-0 mt-1" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 px-6 bg-white border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/visa-izin-tinggal"
              className="inline-flex items-center gap-2 bg-white text-neutral-700 border-2 border-neutral-300 font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-neutral-50 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Link>
            {visa.status === 'unavailable' ? (
              <button
                disabled
                className="inline-flex items-center gap-2 font-bold text-[14px] px-8 py-3 rounded-xl transition-all duration-200 shadow-md bg-neutral-300 text-neutral-500 cursor-not-allowed"
              >
                Tidak Tersedia
              </button>
            ) : (
              <Link
                href="/visa-izin-tinggal/proses"
                className="inline-flex items-center gap-2 bg-red-base text-white font-bold text-[14px] px-8 py-3 rounded-xl hover:bg-yellow-400 hover:text-neutral-900 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Mulai Proses Visa
              </Link>
            )}
          </div>
          {visa.status === 'unavailable' && (
            <p className="text-center text-neutral-500 text-[13px] mt-4">
              Visa ini sedang tidak tersedia untuk pendaftar baru
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
