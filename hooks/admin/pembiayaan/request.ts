import { MOCK_SKEMA, MOCK_PENGAJUAN } from './constant';
import {
  TPembiayaanSkema,
  TPembiayaanPengajuan,
  TPembiayaanSkemaForm,
  TPengajuanFilters,
} from './type.d';
import { PaginatedResponse } from '@/types/common';

let mockSkema = [...MOCK_SKEMA];
let mockPengajuan = [...MOCK_PENGAJUAN];

const TYPE_LABELS = {
  cicilan: 'Cicilan',
  beasiswa: 'Beasiswa',
  sponsor: 'Sponsor',
};

export async function getSkema(): Promise<TPembiayaanSkema[]> {
  return new Promise((resolve) =>
    setTimeout(() => resolve([...mockSkema]), 500)
  );
}

export async function createSkema(
  data: TPembiayaanSkemaForm
): Promise<TPembiayaanSkema> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item: TPembiayaanSkema = {
        ...data,
        id: `s-${Date.now()}`,
        typeLabel: TYPE_LABELS[data.type],
        createdAt: new Date().toISOString(),
      };
      mockSkema.push(item);
      resolve(item);
    }, 500);
  });
}

export async function updateSkema(
  id: string,
  data: TPembiayaanSkemaForm
): Promise<TPembiayaanSkema> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockSkema.findIndex((s) => s.id === id);
      if (idx === -1) return reject(new Error('Skema tidak ditemukan'));
      mockSkema[idx] = {
        ...mockSkema[idx],
        ...data,
        typeLabel: TYPE_LABELS[data.type],
      };
      resolve(mockSkema[idx]);
    }, 500);
  });
}

export async function deleteSkema(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockSkema = mockSkema.filter((s) => s.id !== id);
      resolve();
    }, 500);
  });
}

export async function getPengajuan(
  filters?: TPengajuanFilters
): Promise<PaginatedResponse<TPembiayaanPengajuan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockPengajuan];
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.participantName.toLowerCase().includes(q) ||
            p.skemaName.toLowerCase().includes(q)
        );
      }
      if (filters?.status)
        filtered = filtered.filter((p) => p.status === filters.status);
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

export async function approvePengajuan(
  id: string,
  notes?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockPengajuan.findIndex((p) => p.id === id);
      if (idx === -1) return reject(new Error('Pengajuan tidak ditemukan'));
      mockPengajuan[idx].status = 'approved';
      mockPengajuan[idx].notes = notes;
      resolve();
    }, 500);
  });
}

export async function rejectPengajuan(
  id: string,
  notes: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockPengajuan.findIndex((p) => p.id === id);
      if (idx === -1) return reject(new Error('Pengajuan tidak ditemukan'));
      mockPengajuan[idx].status = 'rejected';
      mockPengajuan[idx].notes = notes;
      resolve();
    }, 500);
  });
}
