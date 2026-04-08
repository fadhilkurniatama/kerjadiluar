import { PaginatedResponse } from '@/types/common';
import { TLamaran, TLamaranDetail, TLamaranFilters, TLamaranUpdateStatus } from './type';
import { MOCK_LAMARAN } from './constant';

export async function getLamaran(
  filters?: TLamaranFilters
): Promise<PaginatedResponse<TLamaran>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_LAMARAN];

      // Apply search filter
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.participantName.toLowerCase().includes(searchLower) ||
            item.participantEmail.toLowerCase().includes(searchLower) ||
            item.lowonganTitle.toLowerCase().includes(searchLower) ||
            item.companyName.toLowerCase().includes(searchLower)
        );
      }

      // Apply status filter
      if (filters?.status) {
        filtered = filtered.filter((item) => item.status === filters.status);
      }

      // Apply lowongan filter
      if (filters?.lowonganId) {
        filtered = filtered.filter((item) => item.lowonganId === filters.lowonganId);
      }

      // Sort by appliedAt (newest first)
      filtered.sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());

      // Pagination
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filtered.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function getLamaranById(id: string): Promise<TLamaranDetail> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const lamaran = MOCK_LAMARAN.find((item) => item.id === id);
      if (!lamaran) {
        reject(new Error('Lamaran tidak ditemukan'));
        return;
      }

      // Mock additional details
      const detail: TLamaranDetail = {
        ...lamaran,
        participantProfile: {
          birthDate: '1995-05-15',
          gender: 'laki-laki',
          address: 'Jl. Sudirman No. 123, Jakarta',
          education: 'S1 Teknik Informatika',
          experience: '3 tahun sebagai Software Engineer',
          skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'SQL'],
        },
        lowonganDetails: {
          country: 'jp',
          type: 'full-time',
          salary: '¥250,000/bulan',
          deadline: '2024-02-28',
        },
      };

      resolve(detail);
    }, 500);
  });
}

export async function updateLamaranStatus(
  id: string,
  data: TLamaranUpdateStatus
): Promise<TLamaran> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const lamaran = MOCK_LAMARAN.find((item) => item.id === id);
      if (!lamaran) {
        reject(new Error('Lamaran tidak ditemukan'));
        return;
      }

      const updated: TLamaran = {
        ...lamaran,
        status: data.status,
        notes: data.notes || lamaran.notes,
        matchScore: data.matchScore || lamaran.matchScore,
      };

      resolve(updated);
    }, 500);
  });
}

export async function deleteLamaran(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_LAMARAN.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Lamaran tidak ditemukan'));
        return;
      }

      resolve();
    }, 500);
  });
}
