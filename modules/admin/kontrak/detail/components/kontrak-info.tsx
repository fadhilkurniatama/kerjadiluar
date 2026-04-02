'use client';

import { FileText, ExternalLink } from 'lucide-react';
import { TKontrak } from '@/hooks/admin/kontrak/type.d';

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function KontrakInfo({ kontrak }: { kontrak: TKontrak }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Informasi Kontrak</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { label: 'Peserta', value: kontrak.participantName },
          { label: 'Tipe', value: kontrak.typeLabel },
          { label: 'Perusahaan', value: kontrak.company },
          { label: 'Posisi', value: kontrak.position },
          { label: 'Durasi', value: kontrak.duration },
          { label: 'Gaji', value: kontrak.salary },
          { label: 'Tanggal Mulai', value: formatDate(kontrak.startDate) },
          { label: 'Tanggal Selesai', value: formatDate(kontrak.endDate) },
          { label: 'Dibuat', value: formatDate(kontrak.createdAt) },
          { label: 'Direview oleh', value: kontrak.reviewedBy || '-' },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-gray-400">{label}</p>
            <p className="text-sm font-medium text-gray-800">{value}</p>
          </div>
        ))}
      </div>

      {kontrak.benefits.length > 0 && (
        <div>
          <p className="text-xs text-gray-400 mb-2">Benefits</p>
          <div className="flex flex-wrap gap-2">
            {kontrak.benefits.map((b, i) => (
              <span
                key={i}
                className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {kontrak.documentUrl && (
        <div>
          <p className="text-xs text-gray-400 mb-2">Dokumen Kontrak</p>
          <a
            href={kontrak.documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-fit"
          >
            <FileText className="h-4 w-4" />
            Download PDF
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
