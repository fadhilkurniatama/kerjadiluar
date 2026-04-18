'use client';

import { TNotifikasi } from '@/hooks/notifikasi-user/type.d';
import NotifikasiItem from './notifikasi-item';

export default function NotifikasiList({ items }: { items: TNotifikasi[] }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <p className="text-4xl">🔔</p>
        <p className="mt-3 font-semibold text-gray-700">Tidak ada notifikasi</p>
        <p className="mt-1 text-sm text-gray-400">Semua notifikasi sudah dibaca.</p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {items.map((n) => <NotifikasiItem key={n.id} item={n} />)}
    </div>
  );
}
