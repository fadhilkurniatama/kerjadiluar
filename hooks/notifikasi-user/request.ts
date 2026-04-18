import { MOCK_NOTIFIKASI } from './constant';
import { TNotifikasi } from './type.d';

let notifData = [...MOCK_NOTIFIKASI];
const delay = () => new Promise((res) => setTimeout(res, 500));

export async function getNotifikasi(): Promise<TNotifikasi[]> {
  await delay();
  return [...notifData].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function markAsRead(id: string): Promise<void> {
  await delay();
  notifData = notifData.map((n) => n.id === id ? { ...n, isRead: true } : n);
}

export async function markAllAsRead(): Promise<void> {
  await delay();
  notifData = notifData.map((n) => ({ ...n, isRead: true }));
}
