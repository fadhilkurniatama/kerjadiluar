'use client';

import { useRouter } from 'next/navigation';
import { Bell, CheckCheck } from 'lucide-react';
import { TNotifikasi } from '@/hooks/notifikasi-user/type.d';
import { useMarkAsRead } from '@/hooks/notifikasi-user/hook';

const TYPE_ICON: Record<TNotifikasi['type'], string> = {
  info: '💬', success: '✅', warning: '⚠️', pipeline: '🚀',
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (d > 0) return `${d} hari lalu`;
  if (h > 0) return `${h} jam lalu`;
  return 'Baru saja';
}

export default function NotifikasiItem({ item }: { item: TNotifikasi }) {
  const router = useRouter();
  const { mutate: markRead } = useMarkAsRead();

  const handleClick = () => {
    if (!item.isRead) markRead(item.id);
    if (item.link) router.push(item.link);
  };

  return (
    <button onClick={handleClick}
      className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:bg-gray-50 ${
        item.isRead ? 'border-gray-100 bg-white' : 'border-blue-100 bg-blue-50'
      }`}>
      {!item.isRead && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />}
      {item.isRead && <span className="mt-1.5 h-2 w-2 shrink-0" />}
      <span className="text-xl shrink-0">{TYPE_ICON[item.type]}</span>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-semibold ${item.isRead ? 'text-gray-700' : 'text-gray-900'}`}>{item.title}</p>
        <p className="mt-0.5 text-sm text-gray-500 line-clamp-2">{item.message}</p>
        <p className="mt-1 text-xs text-gray-400">{timeAgo(item.createdAt)}</p>
      </div>
      {!item.isRead && <CheckCheck className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" />}
    </button>
  );
}
