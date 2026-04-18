'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useNotifikasi, useMarkAllAsRead } from '@/hooks/notifikasi-user/hook';
import NotifikasiList from './components/notifikasi-list';

type Filter = 'all' | 'unread';

export default function NotifikasiModule() {
  const [filter, setFilter] = useState<Filter>('all');
  const { data, isLoading } = useNotifikasi();
  const { mutate: markAll, isLoading: marking } = useMarkAllAsRead();

  const items = data ?? [];
  const unreadCount = items.filter((n) => !n.isRead).length;
  const filtered = filter === 'unread' ? items.filter((n) => !n.isRead) : items;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
            <Bell className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifikasi</h1>
            {unreadCount > 0 && <p className="text-sm text-blue-600">{unreadCount} belum dibaca</p>}
          </div>
        </div>
        {unreadCount > 0 && (
          <button onClick={() => markAll()} disabled={marking}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 disabled:opacity-50">
            Tandai Semua Dibaca
          </button>
        )}
      </div>

      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1 w-fit">
        {(['all', 'unread'] as Filter[]).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
              filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}>
            {f === 'all' ? 'Semua' : `Belum Dibaca${unreadCount > 0 ? ` (${unreadCount})` : ''}`}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-2 animate-pulse">
          {[1,2,3,4].map((i) => <div key={i} className="h-20 rounded-xl bg-gray-200" />)}
        </div>
      ) : (
        <NotifikasiList items={filtered} />
      )}
    </div>
  );
}
