'use client';

import { useState } from 'react';
import { useGenerateLaporan, useDownloadCsv } from '@/hooks/admin/laporan/hook';
import { TLaporanFilter, TLaporanResult } from '@/hooks/admin/laporan/type.d';
import LaporanForm from './components/laporan-form';
import LaporanPreview from './components/laporan-preview';

const today = new Date().toISOString().split('T')[0];
const oneMonthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

const DEFAULT_FILTER: TLaporanFilter = {
  type: 'peserta',
  dateFrom: oneMonthAgo,
  dateTo: today,
  format: 'csv',
};

export default function LaporanModule() {
  const [filter, setFilter] = useState<TLaporanFilter>(DEFAULT_FILTER);
  const [result, setResult] = useState<TLaporanResult | null>(null);

  const { mutate, isLoading } = useGenerateLaporan();
  const downloadCsv = useDownloadCsv();

  const handleGenerate = () => {
    mutate(filter, {
      onSuccess: (data) => setResult(data),
    });
  };

  const handleDownload = () => {
    if (!result) return;
    downloadCsv(filter, result.rows, result.headers);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan & Export</h1>
          <p className="mt-1 text-sm text-gray-500">Generate dan export laporan data platform</p>
        </div>
      </div>

      <LaporanForm
        filter={filter}
        onChange={setFilter}
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />

      {isLoading && (
        <div className="space-y-3 animate-pulse">
          <div className="h-10 w-48 rounded-lg bg-gray-200" />
          <div className="h-64 rounded-xl bg-gray-200" />
        </div>
      )}

      {!isLoading && result && (
        <LaporanPreview result={result} filter={filter} onDownload={handleDownload} />
      )}
    </div>
  );
}
