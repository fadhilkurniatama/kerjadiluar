'use client';

import { Pencil, Trash2, CheckCircle, XCircle } from 'lucide-react';
import {
  TPembiayaanSkema,
  TPembiayaanType,
} from '@/hooks/admin/pembiayaan/type.d';

const TYPE_STYLES: Record<TPembiayaanType, string> = {
  cicilan: 'bg-blue-100 text-blue-700',
  beasiswa: 'bg-green-100 text-green-700',
  sponsor: 'bg-purple-100 text-purple-700',
};

function formatRp(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

type Props = {
  skema: TPembiayaanSkema[];
  onEdit: (s: TPembiayaanSkema) => void;
  onDelete: (id: string) => void;
};

export default function SkemaCards({ skema, onEdit, onDelete }: Props) {
  if (skema.length === 0)
    return (
      <p className="py-12 text-center text-gray-400">
        Belum ada skema pembiayaan.
      </p>
    );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skema.map((s) => (
        <div
          key={s.id}
          className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 flex flex-col gap-3"
        >
          <div className="flex items-start justify-between">
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  TYPE_STYLES[s.type]
                }`}
              >
                {s.typeLabel}
              </span>
              <h3 className="mt-1 font-semibold text-gray-900">{s.name}</h3>
            </div>
            <span
              className={`flex items-center gap-1 text-xs ${
                s.status === 'active' ? 'text-green-600' : 'text-gray-400'
              }`}
            >
              {s.status === 'active' ? (
                <CheckCircle className="h-3.5 w-3.5" />
              ) : (
                <XCircle className="h-3.5 w-3.5" />
              )}
              {s.status === 'active' ? 'Aktif' : 'Nonaktif'}
            </span>
          </div>
          <p className="text-xs text-gray-500 line-clamp-2">{s.description}</p>
          <div className="text-xs text-gray-600 space-y-1">
            <p>
              Range:{' '}
              <span className="font-medium">
                {formatRp(s.minAmount)} – {formatRp(s.maxAmount)}
              </span>
            </p>
            <p>
              Bunga:{' '}
              <span className="font-medium">
                {s.interestRate === 0 ? 'Tanpa bunga' : `${s.interestRate}%`}
              </span>
            </p>
          </div>
          {s.terms.length > 0 && (
            <ul className="text-xs text-gray-500 list-disc list-inside space-y-0.5">
              {s.terms.slice(0, 2).map((t, i) => (
                <li key={i}>{t}</li>
              ))}
              {s.terms.length > 2 && (
                <li className="text-gray-400">+{s.terms.length - 2} lainnya</li>
              )}
            </ul>
          )}
          <div className="flex gap-2 mt-auto pt-2 border-t border-gray-100">
            <button
              onClick={() => onEdit(s)}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100"
            >
              <Pencil className="h-3.5 w-3.5" /> Edit
            </button>
            <button
              onClick={() => onDelete(s.id)}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-red-500 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
