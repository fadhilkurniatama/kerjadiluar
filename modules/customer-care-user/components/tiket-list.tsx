'use client';

import { TTiketUser } from '@/hooks/customer-care-user/type.d';

const STATUS = {
  open: { label: 'Menunggu', cls: 'bg-yellow-100 text-yellow-700' },
  'in-progress': { label: 'Diproses', cls: 'bg-blue-100 text-blue-700' },
  resolved: { label: 'Selesai', cls: 'bg-green-100 text-green-700' },
};

export default function TiketList({ items }: { items: TTiketUser[] }) {
  if (items.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-400">Belum ada tiket yang dibuat.</p>;
  }
  return (
    <div className="space-y-3">
      {items.map((t) => (
        <div key={t.id} className="flex items-start justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4">
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm">{t.subjek}</p>
            <p className="mt-0.5 text-xs text-gray-500 capitalize">{t.kategori.replace('-', ' ')} · {t.createdAt}</p>
            {t.resolvedAt && <p className="text-xs text-green-600">Selesai: {t.resolvedAt}</p>}
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS[t.status].cls}`}>
            {STATUS[t.status].label}
          </span>
        </div>
      ))}
    </div>
  );
}
