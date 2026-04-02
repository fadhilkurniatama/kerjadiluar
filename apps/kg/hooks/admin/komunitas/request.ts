import {
  TKomunitas,
  TPost,
  TKomunitasDetail,
  TKomunitasFilters,
  TKomunitasForm,
  PaginatedResponse,
} from './type';
import { MOCK_KOMUNITAS_DATA, MOCK_POSTS_DATA } from './constant';

export async function getKomunitas(
  filters?: TKomunitasFilters
): Promise<PaginatedResponse<TKomunitas>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredData = [...MOCK_KOMUNITAS_DATA];

      // Apply filters
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(
          (item) =>
            item.name.toLowerCase().includes(searchLower) ||
            item.description.toLowerCase().includes(searchLower)
        );
      }

      if (filters?.status) {
        filteredData = filteredData.filter(
          (item) => item.status === filters.status
        );
      }

      // Pagination
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: filteredData.length,
        page,
        limit,
        totalPages: Math.ceil(filteredData.length / limit),
      });
    }, 500);
  });
}

export async function getKomunitasById(id: string): Promise<TKomunitasDetail> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const komunitas = MOCK_KOMUNITAS_DATA.find((item) => item.id === id);
      if (!komunitas) {
        reject(new Error('Komunitas tidak ditemukan'));
        return;
      }

      const posts = MOCK_POSTS_DATA.filter((post) => post.komunitasId === id);

      resolve({
        ...komunitas,
        posts,
      });
    }, 500);
  });
}

export async function createKomunitas(
  data: TKomunitasForm
): Promise<TKomunitas> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newKomunitas: TKomunitas = {
        id: `k-${Date.now()}`,
        ...data,
        memberCount: 0,
        postCount: 0,
        createdAt: new Date().toISOString(),
      };

      MOCK_KOMUNITAS_DATA.unshift(newKomunitas);
      resolve(newKomunitas);
    }, 500);
  });
}

export async function updateKomunitas(
  id: string,
  data: TKomunitasForm
): Promise<TKomunitas> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_KOMUNITAS_DATA.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Komunitas tidak ditemukan'));
        return;
      }

      MOCK_KOMUNITAS_DATA[index] = {
        ...MOCK_KOMUNITAS_DATA[index],
        ...data,
      };

      resolve(MOCK_KOMUNITAS_DATA[index]);
    }, 500);
  });
}

export async function deleteKomunitas(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_KOMUNITAS_DATA.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Komunitas tidak ditemukan'));
        return;
      }

      MOCK_KOMUNITAS_DATA.splice(index, 1);
      resolve();
    }, 500);
  });
}

export async function hidePost(postId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const postIndex = MOCK_POSTS_DATA.findIndex((post) => post.id === postId);
      if (postIndex !== -1) {
        MOCK_POSTS_DATA[postIndex].status = 'hidden';
      }
      resolve();
    }, 500);
  });
}

export async function flagPost(postId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const postIndex = MOCK_POSTS_DATA.findIndex((post) => post.id === postId);
      if (postIndex !== -1) {
        MOCK_POSTS_DATA[postIndex].status = 'flagged';
      }
      resolve();
    }, 500);
  });
}

export async function deletePost(postId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const postIndex = MOCK_POSTS_DATA.findIndex((post) => post.id === postId);
      if (postIndex !== -1) {
        MOCK_POSTS_DATA.splice(postIndex, 1);

        // Update post count in komunitas
        const komunitasId = MOCK_POSTS_DATA[postIndex]?.komunitasId;
        if (komunitasId) {
          const komunitasIndex = MOCK_KOMUNITAS_DATA.findIndex(
            (k) => k.id === komunitasId
          );
          if (komunitasIndex !== -1) {
            MOCK_KOMUNITAS_DATA[komunitasIndex].postCount = Math.max(
              0,
              MOCK_KOMUNITAS_DATA[komunitasIndex].postCount - 1
            );
          }
        }
      }
      resolve();
    }, 500);
  });
}

export async function publishPost(postId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const postIndex = MOCK_POSTS_DATA.findIndex((post) => post.id === postId);
      if (postIndex !== -1) {
        MOCK_POSTS_DATA[postIndex].status = 'published';
      }
      resolve();
    }, 500);
  });
}
