import { api } from '@/config/api/apiConfig';
import { TLaporanFilter, TLaporanResult } from './type.d';

export async function generateLaporan(filter: TLaporanFilter): Promise<TLaporanResult> {
  const res = await api.post('/admin/laporan', filter);
  return res.data.data;
}

export function convertToCsv(result: TLaporanResult): string {
  const headerRow = result.headers.join(',');
  const dataRows = result.rows.map((row) =>
    result.headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
  );
  return [headerRow, ...dataRows].join('\n');
}

export function downloadCsv(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
