'use client';

import { FileText, Download } from 'lucide-react';
import { TLaporanFilter, TLaporanType } from '@/hooks/admin/laporan/type.d';
import { LAPORAN_LABELS } from '@/hooks/admin/laporan/constant';

const LAPORAN_TYPES: TLaporanType[] = ['peserta', 'lowongan', 'visa', 'kontrak', 'keuangan'];

type Props = {
  filter: TLaporanFilter;
  onChange: (filter: TLaporanFilter) => void;
  onGenerate: () => void;
  isLoading: boolean;
};

export default function LaporanForm({ filter, onChange, onGenerate, isLoading }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
          <FileText className="h-4 w-4 text-blue-600" />
        </div>
        <h2 className="text-base font-semibold text-gray-900">Konfigurasi Laporan</h2>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">Jenis Laporan</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {LAPORAN_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => onChange({ ...filter, type })}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  filter.type === type
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {LAPORAN_LABELS[type].replace('Laporan ', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Tanggal Mulai</label>
            <input
              type="date"
              value={filter.dateFrom}
              onChange={(e) => onChange({ ...filter, dateFrom: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Tanggal Selesai</label>
            <input
              type="date"
              value={filter.dateTo}
              onChange={(e) => onChange({ ...filter, dateTo: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">Format Export</p>
          <div className="flex gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50">
              <input
                type="radio"
                name="format"
                value="csv"
                checked={filter.format === 'csv'}
                onChange={() => onChange({ ...filter, format: 'csv' })}
                className="accent-blue-600"
              />
              <span className="text-sm font-medium text-gray-700">CSV</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 opacity-60">
              <input type="radio" name="format" value="pdf" disabled className="accent-blue-600" />
              <span className="text-sm font-medium text-gray-500">PDF</span>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">Segera</span>
            </label>
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !filter.dateFrom || !filter.dateTo}
        className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {isLoading ? 'Membuat Laporan...' : 'Generate Laporan'}
      </button>
    </div>
  );
}
