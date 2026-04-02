'use client';

import { Download, ExternalLink } from 'lucide-react';
import { TTesResult } from '@/hooks/admin/tes-sertifikasi/type.d';
import { useExportResults } from '@/hooks/admin/tes-sertifikasi/hook';

type Props = {
  tesId: string;
  passingScore: number;
  results: TTesResult[];
};

export default function TesResults({ tesId, passingScore, results }: Props) {
  const exportMutation = useExportResults();

  return (
    <div className="rounded-xl bg-white shadow-sm">
      <div className="flex items-center justify-between border-b px-6 py-4">
        <h3 className="font-semibold text-gray-900">
          Hasil Peserta ({results.length})
        </h3>
        <button
          onClick={() => exportMutation.mutate(tesId)}
          disabled={exportMutation.isLoading || results.length === 0}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          {exportMutation.isLoading ? 'Mengekspor...' : 'Export CSV'}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-500">
              <th className="px-4 py-3 font-medium">Peserta</th>
              <th className="px-4 py-3 font-medium">Skor</th>
              <th className="px-4 py-3 font-medium">Lulus</th>
              <th className="px-4 py-3 font-medium">Tanggal</th>
              <th className="px-4 py-3 font-medium">Sertifikat</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr
                key={r.id}
                className="border-b last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">
                    {r.participantName}
                  </p>
                  <p className="text-xs text-gray-400">{r.participantEmail}</p>
                </td>
                <td className="px-4 py-3 w-40">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.passed ? 'bg-green-500' : 'bg-red-400'
                        }`}
                        style={{
                          width: `${Math.min(
                            (r.score / (passingScore * 1.5)) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        r.passed ? 'text-green-600' : 'text-red-500'
                      }`}
                    >
                      {r.score}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {r.passed ? (
                    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700">
                      Lulus
                    </span>
                  ) : (
                    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-medium bg-red-100 text-red-600">
                      Tidak Lulus
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs">
                  {new Date(r.takenAt).toLocaleDateString('id-ID', {
                    dateStyle: 'medium',
                  })}
                </td>
                <td className="px-4 py-3">
                  {r.certificateUrl ? (
                    <a
                      href={r.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-red-600 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Download
                    </a>
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  Belum ada hasil peserta.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
