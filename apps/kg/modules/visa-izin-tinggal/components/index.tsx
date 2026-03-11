'use client';

import { FC, ReactElement, useState } from 'react';
import { ChevronDown, CheckCircle, Circle } from 'lucide-react';
import { TVisa } from '../../../hooks/visa-izin-tinggal/constant';
import Link from 'next/link';

export const VisaCard: FC<TVisa> = ({
  id,
  tipeVisa,
  negara,
  flag,
  deskripsi,
  waktuProses,
  dokumen,
  biaya,
  status,
}): ReactElement => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`bg-white dark:bg-neutral-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
        status === 'available'
          ? 'border-green-200 dark:border-green-800'
          : 'border-red-200 dark:border-red-800'
      }`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{flag}</span>
            <div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">
                {tipeVisa}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {negara}
              </p>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
              status === 'available'
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
            }`}
          >
            {status === 'available' ? 'Tersedia' : 'Tidak Tersedia'}
          </span>
        </div>

        {/* Description */}
        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 leading-relaxed">
          {deskripsi}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
            <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-1">
              Waktu Proses
            </p>
            <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
              {waktuProses}
            </p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
            <p className="text-xs text-green-600 dark:text-green-400 font-semibold mb-1">
              Biaya
            </p>
            <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
              {biaya}
            </p>
          </div>
        </div>

        {/* Dokumen Section */}
        <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between text-left hover:bg-neutral-50 dark:hover:bg-neutral-700/50 rounded-lg p-2 transition-colors"
          >
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
              Dokumen yang Dibutuhkan ({dokumen.length})
            </span>
            <ChevronDown
              className={`w-5 h-5 text-neutral-600 dark:text-neutral-400 transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isExpanded && (
            <div className="mt-3 space-y-2">
              {dokumen.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-sm p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
                >
                  {doc.required ? (
                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-neutral-400 dark:text-neutral-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <span
                      className={
                        doc.required
                          ? 'text-neutral-900 dark:text-neutral-50'
                          : 'text-neutral-600 dark:text-neutral-400'
                      }
                    >
                      {doc.name}
                    </span>
                    {!doc.required && (
                      <span className="ml-2 text-xs text-neutral-500 dark:text-neutral-500">
                        (Opsional)
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Button */}
        <Link href={`/visa-izin-tinggal/${id}`}>
          <button
            disabled={status === 'unavailable'}
            className={`w-full mt-4 py-3 rounded-lg font-semibold transition-all ${
              status === 'available'
                ? 'bg-gradient-to-r from-pink-600 to-red-600 text-white hover:from-pink-700 hover:to-red-700 hover:scale-105 active:scale-95'
                : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-500 cursor-not-allowed'
            }`}
          >
            {status === 'available' ? 'Lihat Detail' : 'Tidak Tersedia'}
          </button>
        </Link>
      </div>
    </div>
  );
};
