import { MOCK_PAKET, MOCK_PAYMENT_HISTORY } from './constant';
import { TPaket, TPaketForm, TPaymentHistory, TPaymentFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

let mockPaket = [...MOCK_PAKET];
let mockPayments = [...MOCK_PAYMENT_HISTORY];

export async function getPaket(): Promise<TPaket[]> {
  return new Promise((resolve) =>
    setTimeout(() => resolve([...mockPaket]), 500)
  );
}

export async function createPaket(data: TPaketForm): Promise<TPaket> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item: TPaket = {
        ...data,
        id: `pk-${Date.now()}`,
        subscriberCount: 0,
        createdAt: new Date().toISOString(),
      };
      mockPaket.push(item);
      resolve(item);
    }, 500);
  });
}

export async function updatePaket(
  id: string,
  data: TPaketForm
): Promise<TPaket> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockPaket.findIndex((p) => p.id === id);
      if (idx === -1) return reject(new Error('Paket tidak ditemukan'));
      mockPaket[idx] = { ...mockPaket[idx], ...data };
      resolve(mockPaket[idx]);
    }, 500);
  });
}

export async function deletePaket(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockPaket = mockPaket.filter((p) => p.id !== id);
      resolve();
    }, 500);
  });
}

export async function getPaymentHistory(
  filters?: TPaymentFilters
): Promise<PaginatedResponse<TPaymentHistory>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockPayments];
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.participantName.toLowerCase().includes(q) ||
            p.paketName.toLowerCase().includes(q)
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

export async function exportPayments(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const headers = [
        'ID',
        'Peserta',
        'Email',
        'Paket',
        'Jumlah',
        'Metode',
        'Status',
        'Tanggal',
      ];
      const rows = mockPayments.map((p) => [
        p.id,
        p.participantName,
        p.participantEmail,
        p.paketName,
        p.amount,
        p.paymentMethod,
        p.status,
        p.paidAt,
      ]);
      const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
      resolve(csv);
    }, 500);
  });
}
