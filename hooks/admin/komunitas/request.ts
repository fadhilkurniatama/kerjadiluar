import { MOCK_KOMUNITAS, MOCK_POSTS } from './constant';
import { TKomunitas, TKomunitasForm, TPost, TKomunitasFilters, TPostFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getKomunitas(filters?: TKomunitasFilters): Promise<PaginatedResponse<TKomunitas>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_KOMUNITAS];
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter((k) => k.name.toLowerCase().includes(q));
      }
      if (filters?.status) filtered = filtered.filter((k) => k.status === filters.status);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      resolve({
        data: filtered.slice(start, start + limit),
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function createKomunitas(form: TKomunitasForm): Promise<TKomunitas> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: `k-${Date.now()}`, ...form, memberCount: 0, postCount: 0, createdAt: new Date().toISOString() });
    }, 500);
  });
}

export async function updateKomunitas(id: string, form: TKomunitasForm): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => { console.log(`Update komunitas ${id}:`, form); resolve(); }, 500);
  });
}

export async function deleteKomunitas(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => { console.log(`Delete komunitas ${id}`); resolve(); }, 500);
  });
}

export async function getPosts(filters?: TPostFilters): Promise<PaginatedResponse<TPost>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_POSTS];
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) => p.content.toLowerCase().includes(q) || p.authorName.toLowerCase().includes(q)
        );
      }
      if (filters?.komunitasId) filtered = filtered.filter((p) => p.komunitasId === filters.komunitasId);
      if (filters?.status) filtered = filtered.filter((p) => p.status === filters.status);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      resolve({
        data: filtered.slice(start, start + limit),
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function moderatePost(id: string, action: 'hide' | 'flag' | 'publish' | 'delete'): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => { console.log(`Moderate post ${id}: ${action}`); resolve(); }, 500);
  });
}
