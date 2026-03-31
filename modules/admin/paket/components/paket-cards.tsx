'use client';

import { Pencil, Trash2, Check, Star, Building2 } from 'lucide-react';
import { TPaket } from '@/hooks/admin/paket/type.d';

function formatRp(n: number) {
  if (n === 0) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

type Props = {
  paket: TPaket[];
  onEdit: (p: TPaket) => void;
  onDelete: (id: string) => void;
};

export default function PaketCards({ paket, onEdit, onDelete }: Props) {
  if (paket.length === 0)
    return <p className="py-12 text-center text-gray-400">Belum ada paket.</p>;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {paket.map((p) => (
        <div
          key={p.id}
          className={`relative rounded-xl bg-white p-5 shadow-sm border flex flex-col gap-3 ${
            p.isPopular
              ? 'border-red-400 ring-2 ring-red-200'
              : 'border-gray-100'
          }`}
        >
          {/* Popular ribbon */}
          {p.isPopular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="flex items-center gap-1 rounded-full bg-red-600 px-3 py-0.5 text-xs font-semibold text-white">
                <Star className="h-3 w-3" /> Populer
              </span>
            </div>
          )}
          {/* Enterprise badge */}
          {p.isEnterprise && (
            <div className="flex items-center gap-1 text-xs text-purple-600 font-medium">
              <Building2 className="h-3.5 w-3.5" /> Enterprise
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
            <p className="text-2xl font-bold text-red-600 mt-1">
              {p.isEnterprise ? 'Custom' : formatRp(p.price)}
              {!p.isEnterprise && p.price > 0 && (
                <span className="text-sm font-normal text-gray-400">
                  /{p.duration}
                </span>
              )}
            </p>
            {p.price === 0 && !p.isEnterprise && (
              <span className="text-xs text-gray-400">{p.duration}</span>
            )}
          </div>
          <p className="text-xs text-gray-500">{p.description}</p>
          <ul className="space-y-1.5 flex-1">
            {p.features.map((f, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-gray-600"
              >
                <Check className="h-3.5 w-3.5 text-green-500 mt-0.5 shrink-0" />{' '}
                {f}
              </li>
            ))}
          </ul>
          <div className="text-xs text-gray-400 pt-2 border-t border-gray-100">
            {p.subscriberCount} subscriber ·{' '}
            {p.status === 'active' ? (
              <span className="text-green-600">Aktif</span>
            ) : (
              <span className="text-gray-400">Nonaktif</span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(p)}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
            >
              <Pencil className="h-3.5 w-3.5" /> Edit
            </button>
            <button
              onClick={() => onDelete(p.id)}
              className="flex items-center justify-center gap-1 rounded-lg border border-red-100 px-3 py-1.5 text-xs text-red-500 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
