import { MOCK_KONTRAK } from './constant';
import {
  TKontrak,
  TKontrakFilters,
  TKontrakForm,
  TKontrakStatus,
} from './type.d';
import { PaginatedResponse } from '@/types/common';

let mockData = [...MOCK_KONTRAK];

export async function getKontrak(
  filters?: TKontrakFilters
): Promise<PaginatedResponse<TKontrak>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockData];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (k) =>
            k.participantName.toLowerCase().includes(q) ||
            k.company.toLowerCase().includes(q) ||
            k.position.toLowerCase().includes(q)
        );
      }
      if (filters?.type)
        filtered = filtered.filter((k) => k.type === filters.type);
      if (filters?.status)
        filtered = filtered.filter((k) => k.status === filters.status);

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const paged = filtered.slice(start, start + limit);

      resolve({
        data: paged,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function getKontrakById(id: string): Promise<TKontrak | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData.find((k) => k.id === id) || null);
    }, 500);
  });
}

export async function createKontrak(data: TKontrakForm): Promise<TKontrak> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newKontrak: TKontrak = {
        ...data,
        id: `k-${Date.now()}`,
        participantName: `Peserta ${data.participantId}`,
        typeLabel:
          data.type === 'program' ? 'Kontrak Program' : 'Kontrak Kerja LN',
        createdAt: new Date().toISOString(),
      };
      mockData.push(newKontrak);
      resolve(newKontrak);
    }, 500);
  });
}

export async function updateKontrak(
  id: string,
  data: TKontrakForm
): Promise<TKontrak> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockData.findIndex((k) => k.id === id);
      if (idx === -1) return reject(new Error('Kontrak tidak ditemukan'));
      mockData[idx] = {
        ...mockData[idx],
        ...data,
        typeLabel:
          data.type === 'program' ? 'Kontrak Program' : 'Kontrak Kerja LN',
      };
      resolve(mockData[idx]);
    }, 500);
  });
}

export async function deleteKontrak(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockData = mockData.filter((k) => k.id !== id);
      resolve();
    }, 500);
  });
}

export async function updateKontrakStatus(
  id: string,
  status: TKontrakStatus
): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockData.findIndex((k) => k.id === id);
      if (idx === -1) return reject(new Error('Kontrak tidak ditemukan'));
      mockData[idx].status = status;
      resolve();
    }, 500);
  });
}
