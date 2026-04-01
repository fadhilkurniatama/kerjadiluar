import { MOCK_TES, MOCK_TES_RESULTS } from './constant';
import { TTes, TTesDetail, TTesFilters, TTesForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getTes(
  filters?: TTesFilters
): Promise<PaginatedResponse<TTes>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_TES];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter((t) => t.name.toLowerCase().includes(q));
      }
      if (filters?.type) {
        filtered = filtered.filter((t) => t.type === filters.type);
      }
      if (filters?.level) {
        filtered = filtered.filter((t) => t.level === filters.level);
      }
      if (filters?.isRequired !== undefined) {
        filtered = filtered.filter((t) => t.isRequired === filters.isRequired);
      }
      if (filters?.status) {
        filtered = filtered.filter((t) => t.status === filters.status);
      }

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

export async function getTesById(id: string): Promise<TTesDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tes = MOCK_TES.find((t) => t.id === id) || null;
      if (!tes) return resolve(null);
      const results = MOCK_TES_RESULTS.filter((r) => r.tesId === id);
      resolve({ ...tes, results });
    }, 500);
  });
}

export async function createTes(data: TTesForm): Promise<TTes> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newTes: TTes = {
        ...data,
        id: `tes-${Date.now()}`,
        typeLabel:
          data.type === 'bahasa'
            ? 'Bahasa'
            : data.type === 'teknis'
            ? 'Teknis'
            : 'Keahlian',
        participantCount: 0,
        passRate: 0,
        createdAt: new Date().toISOString(),
      };
      resolve(newTes);
    }, 500);
  });
}

export async function updateTes(id: string, data: TTesForm): Promise<TTes> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const existing = MOCK_TES.find((t) => t.id === id);
      const updated: TTes = {
        ...(existing || ({} as TTes)),
        ...data,
        id,
        typeLabel:
          data.type === 'bahasa'
            ? 'Bahasa'
            : data.type === 'teknis'
            ? 'Teknis'
            : 'Keahlian',
      };
      resolve(updated);
    }, 500);
  });
}

export async function deleteTes(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log(`Delete tes ${id}`);
      resolve();
    }, 500);
  });
}

export async function exportTesResults(tesId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = MOCK_TES_RESULTS.filter((r) => r.tesId === tesId);
      const tes = MOCK_TES.find((t) => t.id === tesId);

      const header = 'Nama,Email,Skor,Lulus,Tanggal,Sertifikat\n';
      const rows = results
        .map((r) =>
          [
            r.participantName,
            r.participantEmail,
            r.score,
            r.passed ? 'Ya' : 'Tidak',
            new Date(r.takenAt).toLocaleDateString('id-ID'),
            r.certificateUrl || '-',
          ].join(',')
        )
        .join('\n');

      const blob = new Blob([header + rows], {
        type: 'text/csv;charset=utf-8;',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hasil-tes-${tes?.name || tesId}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      resolve();
    }, 500);
  });
}
