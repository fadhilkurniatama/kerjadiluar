import { useMutation } from '@tanstack/react-query';
import { generateLaporan, convertToCsv, downloadCsv } from './request';
import { TLaporanFilter } from './type.d';
import { LAPORAN_LABELS } from './constant';

export function useGenerateLaporan() {
  return useMutation({
    mutationFn: (filter: TLaporanFilter) => generateLaporan(filter),
  });
}

export function useDownloadCsv() {
  return (filter: TLaporanFilter, rows: Record<string, string | number>[], headers: string[]) => {
    const csv = convertToCsv({ type: filter.type, headers, rows, generatedAt: new Date().toISOString() });
    const label = LAPORAN_LABELS[filter.type].replace(' ', '-').toLowerCase();
    downloadCsv(csv, `${label}-${filter.dateFrom}-${filter.dateTo}.csv`);
  };
}
